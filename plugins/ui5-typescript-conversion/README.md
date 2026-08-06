# UI5 TypeScript Conversion Plugin for Coding Agents

## Key Features

- Converts JavaScript-based UI5 projects to TypeScript

## Installation

### Claude Code (Anthropic Directory)

Install from the [Anthropic Directory](https://claude.ai/customize/plugins/id/013662be-2a03-43a3-b591-828f0f163ba2%40anthropic-plugin-directory) on claude.ai. Once added to your account, Claude Code loads it automatically in every session.

### GitHub Copilot CLI

```bash
copilot plugin install ui5-typescript-conversion@awesome-copilot
```

Use the `/plugin` command if you already started an interactive GitHub Copilot CLI session.

```bash
/plugin install ui5-typescript-conversion@awesome-copilot
```

### First-Party Marketplace

You can also add this repository directly as a marketplace and install from it:

```bash
# Claude Code
claude plugin marketplace add UI5/plugins-coding-agents
claude plugin install ui5-typescript-conversion@ui5-plugins-official

# GitHub Copilot
copilot plugin marketplace add UI5/plugins-coding-agents
copilot plugin install ui5-typescript-conversion@ui5-plugins-official
```

### OpenAI Codex CLI

```bash
codex plugin marketplace add UI5/plugins-coding-agents
codex plugin add ui5-typescript-conversion@ui5-plugins-official
```

In an interactive OpenAI Codex CLI session, use `/plugins` to browse and install plugins from the configured marketplace.

```text
/plugins
```

### Installing Skills Only

If your coding agent doesn't support plugins, install the skills directly using the [skills](https://www.npmjs.com/package/skills) package:

```bash
npx skills add UI5/plugins-coding-agents
```
