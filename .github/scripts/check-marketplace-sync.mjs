#!/usr/bin/env node
/**
 * Verifies the two marketplace manifests stay consistent with each other and
 * with each plugin's own plugin.json:
 *
 *   - .claude-plugin/marketplace.json   (Claude Code)
 *   - .github/plugin/marketplace.json   (GitHub Copilot)
 *   - plugins/<name>/plugin.json        (per-plugin manifest)
 *
 * Both manifests reference each plugin through a pinned source pointing at the
 * last released tag ("v<metadata.version>"): Claude Code uses a git-subdir
 * source (github plugin sources don't support subdirectory paths), while
 * Copilot uses a github source with path. On release, release-please bumps metadata.version and re-pins every source ref to the
 * matching tag in the same pass, via the extra-files entries in
 * release-please-config.json (its generic-json updater rewrites the semver
 * portion of each ref string in place, preserving the "v" prefix).
 *
 * A byte-identical diff between the two manifests is impossible by design (the
 * display fields are ordered differently and Copilot carries a per-plugin
 * version), so this checks the plugin set, the shared display fields and the
 * pinned sources instead.
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const CLAUDE_PATH = ".claude-plugin/marketplace.json";
const COPILOT_PATH = ".github/plugin/marketplace.json";
const REPO = "UI5/plugins-coding-agents";

const read = (rel) => JSON.parse(readFileSync(join(repoRoot, rel), "utf8"));

const errors = [];
const fail = (msg) => errors.push(msg);

// The tag a plugin directory is pinned to for a release. Derived from the
// marketplace's own metadata.version so there is a single source of truth.
const refFor = (version) => `v${version}`;

// Copilot uses a github source with path; Claude Code uses git-subdir (github
// plugin sources don't support path).
const expectedClaudeSource = (name, ref) => ({
	source: "git-subdir",
	url: REPO,
	path: `plugins/${name}`,
	ref,
});

const expectedCopilotSource = (name, ref) => ({
	source: "github",
	repo: REPO,
	path: `plugins/${name}`,
	ref,
});

const claude = read(CLAUDE_PATH);
const copilot = read(COPILOT_PATH);

// Top-level: both manifests describe the same marketplace.
if (claude.name !== copilot.name) {
	fail(`Top-level "name" differs: Claude="${claude.name}" vs Copilot="${copilot.name}"`);
}

const claudeByName = new Map(claude.plugins.map((p) => [p.name, p]));
const copilotByName = new Map(copilot.plugins.map((p) => [p.name, p]));

const claudeNames = [...claudeByName.keys()].sort();
const copilotNames = [...copilotByName.keys()].sort();
if (JSON.stringify(claudeNames) !== JSON.stringify(copilotNames)) {
	fail(
		`Plugin sets differ:\n  Claude:  ${claudeNames.join(", ")}\n  Copilot: ${copilotNames.join(", ")}`,
	);
}

// Both manifests pin their sources to the tag named after their own
// metadata.version. Compute each manifest's expected ref independently so a
// mismatch between the two surfaces as an explicit, readable error.
const claudeRef = refFor(claude.metadata?.version);
const copilotRef = refFor(copilot.metadata?.version);

// Fields that must match across all three sources for every plugin.
const SHARED = ["description", "keywords"];

for (const name of claudeNames) {
	const c = claudeByName.get(name);
	const g = copilotByName.get(name);
	if (!g) continue; // already reported by the set check above

	let plugin;
	try {
		plugin = read(`plugins/${name}/plugin.json`);
	} catch {
		fail(`"${name}": missing plugins/${name}/plugin.json referenced by the marketplace`);
		continue;
	}

	for (const field of SHARED) {
		const values = {
			"plugin.json": plugin[field],
			"claude marketplace": c[field],
			"copilot marketplace": g[field],
		};
		const serialized = Object.fromEntries(
			Object.entries(values).map(([k, v]) => [k, JSON.stringify(v)]),
		);
		const distinct = new Set(Object.values(serialized));
		if (distinct.size > 1) {
			fail(
				`"${name}" field "${field}" differs:\n` +
					Object.entries(serialized)
						.map(([src, v]) => `    ${src}: ${v}`)
						.join("\n"),
			);
		}
	}

	// Copilot entry carries a version for display; it must match plugin.json.
	if (g.version !== undefined && g.version !== plugin.version) {
		fail(
			`"${name}" version mismatch: copilot marketplace="${g.version}" vs plugin.json="${plugin.version}"`,
		);
	}

	// The Claude entry must NOT carry a per-plugin version. Claude Code reads the
	// version from the plugin's own plugin.json, and release-please's recursive
	// "$..version" jsonpath would silently bump a stray value here.
	if (c.version !== undefined) {
		fail(
			`"${name}" claude marketplace entry sets version="${c.version}"; remove it (Claude Code reads the version from plugin.json)`,
		);
	}

	// Both sources must be a GitHub source pinned to the release tag so adding
	// the marketplace serves the last released state, never the working tree.
	const expectedG = expectedCopilotSource(name, copilotRef);
	if (JSON.stringify(g.source) !== JSON.stringify(expectedG)) {
		fail(
			`"${name}" copilot source differs:\n` +
				`    actual:   ${JSON.stringify(g.source)}\n` +
				`    expected: ${JSON.stringify(expectedG)}\n` +
				`    (release-please re-pins source.ref on release; set it to "${copilotRef}" to match metadata.version)`,
		);
	}

	const expectedC = expectedClaudeSource(name, claudeRef);
	if (JSON.stringify(c.source) !== JSON.stringify(expectedC)) {
		fail(
			`"${name}" claude source differs:\n` +
				`    actual:   ${JSON.stringify(c.source)}\n` +
				`    expected: ${JSON.stringify(expectedC)}\n` +
				`    (release-please re-pins source.ref on release; set it to "${claudeRef}" to match metadata.version)`,
		);
	}
}

// metadata.version must agree across both manifests AND the plugins' plugin.json,
// so the displayed marketplace version never drifts from the real plugin versions.
const pluginVersions = new Set(
	claudeNames.map((name) => {
		try {
			return read(`plugins/${name}/plugin.json`).version;
		} catch {
			return undefined;
		}
	}),
);
if (pluginVersions.size === 1) {
	const [pluginVersion] = pluginVersions;
	for (const [label, meta] of [
		["Claude", claude.metadata],
		["Copilot", copilot.metadata],
	]) {
		if (meta?.version !== pluginVersion) {
			fail(
				`${label} metadata.version="${meta?.version}" should match the plugin version "${pluginVersion}"`,
			);
		}
	}
} else if (claude.metadata?.version !== copilot.metadata?.version) {
	// Plugins carry mixed versions (unexpected): at minimum the two manifests must agree.
	fail(
		`metadata.version differs: Claude="${claude.metadata?.version}" vs Copilot="${copilot.metadata?.version}"`,
	);
}

if (errors.length > 0) {
	for (const e of errors) console.error(`::error::${e}`);
	console.error(`\nMarketplace consistency check failed with ${errors.length} error(s).`);
	process.exit(1);
}

console.log("Marketplace manifests are consistent.");
