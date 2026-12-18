# OpenDive

**圈住屏幕上的内容，把它变成下次还能用的工具。**

[English](README.md) · [路线图](https://github.com/Nyarlathoteppppp/OpenDive/issues/1) · [可认领任务](https://github.com/Nyarlathoteppppp/OpenDive/issues?q=is%3Aissue%20is%3Aopen%20no%3Aassignee%20label%3A%22help%20wanted%22) · [贡献指南](CONTRIBUTING.md)

OpenDive 是一个从 macOS 起步的开源 AI 桌面助手。我们希望你在当前应用里指一下、说一句，就能得到可以直接操作的工具。遇到同类任务，还可以把上次的工具拿出来继续用。

## 先在 DeepSeek Harness 里试用

[从「发现」安装 Mac 插件](integrations/deepseek-harness/MARKET.md#中文) · [工具与数据流](integrations/deepseek-harness/README.md)

> 用 OpenDive 把准备演示的四步放到桌面上，顺序是打开幻灯片、检查投屏、测试声音、关闭通知。

清单会浮在其他窗口上方。勾完前两项，回到同一对话问「用 OpenDive 看我还剩哪几步，下一步怎么做？」清单无需录屏、辅助功能权限或额外的 API Key。可选的桌面指引需要已连接的桌面会话，并会在 Mac 上请求确认。

## 接下来想做的体验

圈住论文里的公式，说「让我用滑块调节温度」。拖动滑块就能看到概率分布变化。把这次生成的工具[保存下来](https://github.com/Nyarlathoteppppp/OpenDive/issues/18)，下次换一组数据继续用。[AI Lens](https://github.com/Nyarlathoteppppp/OpenDive/issues/2) 计划先用公式实验台和用量估算器验证同一套组件。

## 独立桌面版进度

当前仓库基于 [Freefall v0.3.0](https://github.com/walidboulanouar/freefall/tree/8fc22dd0255aebf05d1aa777dd2920ebdcdd472a)，包含 Swift 客户端、Python Agent 和通信协议。目前可以编译客户端、运行离线测试，尚未发布独立桌面安装包。

上游应用名、配置目录、钥匙串服务和更新源仍待[独立拆分](https://github.com/Nyarlathoteppppp/OpenDive/issues/17)。运行安装脚本或 `make app` 可能覆盖已有 Freefall 的配置。开发阶段请使用下面的命令，无需启动桌面会话。

### 本地编译与测试

准备 macOS 14 或更高版本及 Swift 6 工具链。

```sh
git clone https://github.com/Nyarlathoteppppp/OpenDive.git
cd OpenDive
swift build --package-path app --product FreefallApp
app/scripts/test.sh --filter 'FreefallCoreTests|history'
```

## 第一次参与

查看[路线图](https://github.com/Nyarlathoteppppp/OpenDive/issues/1)和[贡献指南](CONTRIBUTING.md)。反馈问题时，附上一组可公开的示例、预期结果和实际表现，方便其他人复现。

## 致谢

OpenDive 独立维护，保留 [Freefall 贡献者](https://github.com/walidboulanouar/freefall/graphs/contributors)的提交历史和 [MIT 许可](LICENSE)。代码中的上游版本号和基准数据属于 Freefall。OpenDive 与 OpenAI 无隶属关系。
