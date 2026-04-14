[English](./README.md) | [中文](./README.zh-CN.md)

# llms-txt-check

![llms-txt-check social preview](./docs/assets/social-preview.png)

`llms-txt-check` is a zero-dependency Node CLI that validates a repo's `llms.txt` before you publish broken links, weak summaries, or messy section structure.

If you want a quick answer to "is this `llms.txt` credible enough to ship?", this repo gives it in one command.

## Quick Proof

- validates the required H1 title and summary paragraph
- catches duplicate headings and malformed Markdown links
- flags unusual ordering for common sections such as `Docs` and `Examples`
- prints human-readable text or JSON for CI and tooling

## Requirements

- Node.js `>=20`
- no runtime dependencies

## Install

```bash
npm install
```

## Usage

```bash
node bin/llms-txt-check.js --file examples/good/llms.txt --format text
```

JSON mode:

```bash
node bin/llms-txt-check.js --file examples/bad/llms.txt --format json
```

## Demo

- Social preview: [docs/assets/social-preview.png](./docs/assets/social-preview.png)
- Terminal demo: [docs/assets/demo-terminal.png](./docs/assets/demo-terminal.png)
- Animated demo: [docs/assets/demo.gif](./docs/assets/demo.gif)

## Examples

- Good sample: [examples/good/llms.txt](./examples/good/llms.txt)
- Broken sample: [examples/bad/llms.txt](./examples/bad/llms.txt)

## Output

```text
llms.txt check passed
title: ToolmeshAI
summary: Practical MCP, docs, and agent workflow tools for builders who want reusable open-source utilities.
```

## Development

```bash
npm test
```

## Repository docs

- [Release notes: v0.1.0](./docs/releases/v0.1.0.md)
- [Contributing](./CONTRIBUTING.md)
- [Security policy](./SECURITY.md)
- [Support](./SUPPORT.md)
- [Code of conduct](./CODE_OF_CONDUCT.md)

## Related repos

- [`docs-to-context`](https://github.com/ToolmeshAI/docs-to-context)
- [`safe-mcp-config`](https://github.com/ToolmeshAI/safe-mcp-config)
- [`ToolmeshAI`](https://github.com/ToolmeshAI)

## License

MIT. See [LICENSE](./LICENSE).
