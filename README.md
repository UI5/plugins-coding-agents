![UI5 logo](./docs/images/UI5_logo_wide.png)

# UI5 Plugins for Coding Agents

> Start your UI5 journey with coding agents.

[![OpenUI5 Community Slack (#tooling channel)](https://img.shields.io/badge/slack-join-44cc11.svg)](https://ui5-slack-invite.cfapps.eu10.hana.ondemand.com/)
[![Contributor Covenant](https://img.shields.io/badge/Contributor%20Covenant-v2.1%20adopted-ff69b4.svg)](https://github.com/UI5/plugins-coding-agents?tab=coc-ov-file#readme)
[![REUSE status](https://api.reuse.software/badge/github.com/UI5/plugins-coding-agents)](https://api.reuse.software/info/github.com/UI5/plugins-coding-agents)

- [UI5 plugins for Coding Agents](#ui5-plugins-for-coding-agents)
	- [Features](#features)
	- [Plugin Overview](#plugin-overview)
	- [Further Information](#further-information)
	- [Support, Feedback, Contributing](#support-feedback-contributing)
	- [Security / Disclosure](#security--disclosure)
	- [Code of Conduct](#code-of-conduct)
	- [Licensing](#licensing)

## Key Features

- Helps with the creation of new UI5 projects when working with coding agents
- Supports the developer to detect and fix UI5-specific errors
- Provides additional UI5-specific information for coding agents

## Plugin Overview

| Plugin | Description | Installation |
| ------ | ----------- | ------------ |
| [UI5](./plugins/ui5/README.md) | Full-featured SAPUI5/OpenUI5 development plugin that supports project creation, API reference look-up, UI5 linter integration, and a broad set of best-practice skills. | [Installation Guide](./plugins/ui5/README.md#installation) |
| [UI5 Modernization](./plugins/ui5-modernization/README.md) | Autonomous, multi-phase workflow and specialized skills for modernizing UI5 projects by replacing deprecated APIs and eliminating legacy patterns. | [Installation Guide](./plugins/ui5-modernization/README.md#installation) |
| [UI5 TypeScript Conversion](./plugins/ui5-typescript-conversion/README.md) | Converts JavaScript-based UI5 projects to TypeScript with guided, step-by-step conversion skills. | [Installation Guide](./plugins/ui5-typescript-conversion/README.md#installation) |

## UI5 Marketplace

All plugins in this repository are also available as a first-party marketplace you can add directly, so you can install any of them straight from the source repo.

### Claude Code CLI

```bash
claude plugin marketplace add UI5/plugins-coding-agents
claude plugin install ui5@ui5-plugins-official
claude plugin install ui5-modernization@ui5-plugins-official
claude plugin install ui5-typescript-conversion@ui5-plugins-official
```

### GitHub Copilot CLI

```bash
copilot plugin marketplace add UI5/plugins-coding-agents
copilot plugin install ui5@ui5-plugins-official
copilot plugin install ui5-modernization@ui5-plugins-official
copilot plugin install ui5-typescript-conversion@ui5-plugins-official
```

> The plugins also remain available through the Anthropic (`claude-plugins-official`) and GitHub Copilot (`awesome-copilot`) marketplaces — see each plugin's installation guide.

## Further Information

- [Claude Code Docs](https://code.claude.com/docs/)

## Support, Feedback, Contributing

This project is open to feature requests/suggestions, bug reports, etc. via [GitHub issues](https://github.com/UI5/plugins-coding-agents/issues). Contribution and feedback are encouraged and always welcome. For more information about how to contribute, the project's structure, as well as additional contribution information, see our [Contribution Guidelines](CONTRIBUTING.md).

You can also chat with us in the [`#ai`](https://openui5.slack.com/archives/C0ALUUXQN9K) channel of the [OpenUI5 Community Slack](https://ui5-slack-invite.cfapps.eu10.hana.ondemand.com/). For public Q&A, use the [`ui5-plugins-for-coding-agents` tag on Stack Overflow](https://stackoverflow.com/questions/tagged/ui5-plugins-for-coding-agents).

## Security / Disclosure

If you find any bug that might be a security problem, please follow the instructions given in [Security Policy](https://github.com/UI5/plugins-coding-agents/security/policy) on how to report it. Please do not create GitHub issues for security-related concerns or problems.

## Code of Conduct

We as members, contributors, and leaders pledge to make participation in our community a harassment-free experience for everyone. By participating in this project, you agree to abide by its [Code of Conduct](https://github.com/UI5/plugins-coding-agents?tab=coc-ov-file#readme) at all times.

## Licensing

Copyright 2026 SAP SE or an SAP-affiliate company and contributors. Please see our [LICENSE](./LICENSE) for copyright and license information. Detailed information including third-party components and their licensing/copyright information is available [via the REUSE tool](https://api.reuse.software/info/github.com/UI5/plugins-coding-agents).
