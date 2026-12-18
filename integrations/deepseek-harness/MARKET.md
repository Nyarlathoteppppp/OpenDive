# OpenDive for DeepSeek Harness

[中文](#中文) · [English](#english)

## 中文

在 Mac 上，把对话里的步骤变成一张浮在其他窗口上方的清单。逐项勾选后，回到原对话问「还剩哪几步？」

### 从「发现」安装

1. 打开 DeepSeek Harness 的 **插件 → 实验性插件**，启用 **自定义插件索引**。
2. 进入 **发现 → 添加索引源**，粘贴下方地址。这个设置只对当前配置生效。

   ```text
   https://raw.githubusercontent.com/Nyarlathoteppppp/OpenDive/main/integrations/deepseek-harness/index.json
   ```

3. 选择 **OpenDive** 索引，搜索 `OpenDive`，点 **安装**。确认来源为 `Nyarlathoteppppp/OpenDive`，目录为 `integrations/deepseek-harness`，核对提交后继续。
4. 在 **已安装** 中确认 OpenDive 已启用。如果 Harness 提示重启，按提示操作。
5. 新建 **标准（Standard）** 会话，试试「用 OpenDive 把排查网络故障的三个步骤放到置顶清单」。从 Harness 0.3.0-rc.2 起，内置 [Chat 模式只开放网页搜索和抓取工具](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/docs/upgrade-guide/v0.3.0-rc.2/chat-tools/guide.md)。

清单只需在 Mac 本机运行 Harness。可选的桌面指引另需已连接的 OpenDive / Freefall 桌面会话。你可以说「带我做清单第 2 步」，在 Mac 上确认后，插件才会把这一步交给桌面端。桌面端会把共享画面发送给它配置的模型，可能产生 API 费用。

DeepSeek Harness 默认不附带索引源。这个索引由 OpenDive 维护，添加后才能在该索引中找到插件。安装项是 Harness 插件，OpenDive 独立桌面版尚未发布。详见 [DeepSeek Harness 插件索引指南](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/plugin-market.zh.md)。

## English

Keep the steps from a conversation above your other Mac windows. Check off an item, return to the same chat and ask what remains.

### Install from Discover

1. In DeepSeek Harness, go to **Plugins → Experimental plugins** and enable **Custom plugin indexes**.
2. Open **Discover → Add index source** and paste this URL into your current profile.

   ```text
   https://raw.githubusercontent.com/Nyarlathoteppppp/OpenDive/main/integrations/deepseek-harness/index.json
   ```

3. Choose the **OpenDive** index, search for `OpenDive`, then select **Install**. Check the repository `Nyarlathoteppppp/OpenDive`, the directory `integrations/deepseek-harness` and the commit before confirming.
4. Under **Installed**, check that OpenDive is enabled. Restart Harness if prompted.
5. Start a **Standard** session and ask, “Put three network troubleshooting steps in an OpenDive checklist.” Since Harness 0.3.0-rc.2, [Chat mode only offers web search and fetch](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/docs/upgrade-guide/v0.3.0-rc.2/chat-tools/guide.md).

The checklist works with Harness running locally on your Mac. Optional on-screen guidance needs a connected OpenDive / Freefall desktop session. Ask “Guide me through step 2” and confirm on your Mac to hand off that step. The desktop app sends the shared screen to its configured model, which may incur API charges.

Harness ships without a default index. Adding this project-maintained source makes the plugin visible in your profile. The standalone OpenDive desktop app is still in development. See the [Harness plugin index guide](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/plugin-market.md).

### Maintaining the index

Commit the installable bundle first. In a second commit, add a version entry to [index.json](https://github.com/Nyarlathoteppppp/OpenDive/blob/main/integrations/deepseek-harness/index.json) with that bundle commit’s full SHA, its Unix timestamp in seconds and the package’s exact version and `engines.dsh` range. Keep previous versions available. The source URL tracks the index on `main`, while each installation uses a specific commit.
