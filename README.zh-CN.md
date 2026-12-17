# OpenDive

**圈住屏幕上的内容，把它变成下次还能用的工具。**

[English](README.md) · [路线图](https://github.com/Nyarlathoteppppp/OpenDive/issues/1) · [可认领任务](https://github.com/Nyarlathoteppppp/OpenDive/issues?q=is%3Aissue%20is%3Aopen%20no%3Aassignee%20label%3A%22help%20wanted%22) · [贡献指南](CONTRIBUTING.md)

OpenDive 是一个从 macOS 起步的开源 AI 桌面助手。我们希望你在当前应用里指一下、说一句，就能得到可以直接操作的工具。遇到同类任务，还可以把上次的工具拿出来继续用。

## 首版想做的体验

1. 圈住网页上的模型价目表，说「每天调用 100 次，一个月要花多少？」
2. 旁边出现一个计算器。对照原表确认单价，拖动滑块改用量，费用在本机即时重算。
3. 保存计算器。明天打开另一家网站，说「用上次那个」，换成新价格继续算。分享给同事时，只传工具和选定的默认值，原截图留在自己手里。

我们想先让大家能分享 [Lens 工具](https://github.com/Nyarlathoteppppp/OpenDive/issues/18)。一个文件描述输入、控件和计算关系。再用[论文公式实验台](https://github.com/Nyarlathoteppppp/OpenDive/issues/5)验证同一套组件能否处理不同问题。后续再开放更多动作、观察条件和模型接入方式。

## 现在能做什么

当前仓库基于 [Freefall v0.3.0](https://github.com/walidboulanouar/freefall/tree/8fc22dd0255aebf05d1aa777dd2920ebdcdd472a)，包含 Swift 客户端、Python Agent 和通信协议。可以编译客户端、运行离线测试、认领小任务。上面的交互是首版目标，目前还没有 OpenDive 安装包。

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

可以从[月费计算](https://github.com/Nyarlathoteppppp/OpenDive/issues/19)、[温度与概率](https://github.com/Nyarlathoteppppp/OpenDive/issues/20)、[历史搜索](https://github.com/Nyarlathoteppppp/OpenDive/issues/21)或[跨屏选区](https://github.com/Nyarlathoteppppp/OpenDive/issues/22)开始。先看有没有人认领或提交 PR，再留言说明你想做哪部分、准备怎么验证。四项都能用合成数据完成，无需 API Key、麦克风或录屏权限。

## 致谢

OpenDive 独立维护，保留 [Freefall 贡献者](https://github.com/walidboulanouar/freefall/graphs/contributors)的提交历史和 [MIT 许可](LICENSE)。代码中的上游版本号和基准数据属于 Freefall。OpenDive 与 OpenAI 无隶属关系。
