[English](./README.md) | [中文](./README.zh-CN.md)

# llms-txt-check

![llms-txt-check social preview](./docs/assets/social-preview.png)

`llms-txt-check` 是一个零依赖 Node CLI，用来在公开发布前检查仓库里的 `llms.txt`，避免把坏链接、弱摘要和混乱结构直接发出去。

如果你想快速知道“这个 `llms.txt` 现在能不能发”，这个仓库就是最短路径。

## 快速说明

- 检查必需的 H1 标题和摘要段落
- 捕获重复标题和损坏的 Markdown 链接
- 对常见章节如 `Docs`、`Examples` 的异常顺序给出提醒
- 同时支持文本输出和 JSON 输出，方便 CI 或脚本调用

## 依赖要求

- Node.js `>=20`
- 无运行时依赖

## 安装

```bash
npm install
```

## 用法

```bash
node bin/llms-txt-check.js --file examples/good/llms.txt --format text
```

JSON 模式：

```bash
node bin/llms-txt-check.js --file examples/bad/llms.txt --format json
```

## 演示素材

- 社交预览图：[docs/assets/social-preview.png](./docs/assets/social-preview.png)
- 终端演示图：[docs/assets/demo-terminal.png](./docs/assets/demo-terminal.png)
- 动图演示：[docs/assets/demo.gif](./docs/assets/demo.gif)

## 示例

- 合格样例：[examples/good/llms.txt](./examples/good/llms.txt)
- 故障样例：[examples/bad/llms.txt](./examples/bad/llms.txt)

## 开发

```bash
npm test
```

## 仓库文档

- [Release notes: v0.1.0](./docs/releases/v0.1.0.md)
- [Contributing](./CONTRIBUTING.md)
- [Security policy](./SECURITY.md)
- [Support](./SUPPORT.md)
- [Code of conduct](./CODE_OF_CONDUCT.md)

## 相关仓库

- [`docs-to-context`](https://github.com/ToolmeshAI/docs-to-context)
- [`safe-mcp-config`](https://github.com/ToolmeshAI/safe-mcp-config)
- [`ToolmeshAI`](https://github.com/ToolmeshAI)

## 许可证

MIT，见 [LICENSE](./LICENSE)。
