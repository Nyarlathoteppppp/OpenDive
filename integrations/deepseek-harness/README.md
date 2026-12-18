# OpenDive for DeepSeek Harness

[Install from Discover · 从「发现」安装](https://github.com/Nyarlathoteppppp/OpenDive/blob/main/integrations/deepseek-harness/MARKET.md)

Pin a short set of instructions above your Mac windows. Check steps off without switching back to Harness. Ask the same conversation what’s left when you need help.

> 用 OpenDive 把准备演示的四步放到桌面上，顺序是打开幻灯片、检查投屏、测试声音、关闭通知。

Check off two steps, then ask **“用 OpenDive 看我还剩哪几步，解释第一项怎么做。”** The assistant can read the check marks when it calls the progress tool. It does not observe whether you actually performed a step.

## Tools

| Tool | Behavior |
| --- | --- |
| `opendive_checklist` | Open a panel with a title and ordered items. Providing a new list replaces the previous one for this agent. |
| `opendive_progress` | Read the current agent’s checklist and completion flags. Step numbers begin at 1. |
| `opendive_close` | Close the current checklist. You can also click the close button in the panel. |
| `opendive_guide` | Ask for native confirmation before sending one numbered step to an already connected local desktop session in Guide mode. |

The plugin runs on the Mac hosting Harness. Checklist state lives in memory for the lifetime of the panel and agent. Clicking a checkbox updates the local progress bar without a new model request. The tools return their results through Harness, which can include them in its conversation history and model context. The checklist uses macOS AppKit through `osascript`. It needs no separate API key, screen capture, microphone, or Accessibility access.

The optional guide requires a running OpenDive / Freefall session on its default local socket. The desktop agent uses its own permissions and may send screen data to its configured provider. Starting a guide switches that desktop session to Guide mode. Closing a checklist does not stop an active guide. Use the desktop app’s stop control for that.

## Development

Use the Node version supported by your Harness build. The host supplies `@deepseek-ai/dsh-tools`. The pinned development copy is only needed for tests.

```sh
cd integrations/deepseek-harness
npm install --ignore-scripts --no-package-lock
npm test
```

On macOS the native test clicks checkboxes on a hidden AppKit panel. Other tests exercise session isolation, cancellation and the control socket with synthetic data. No model credentials or running desktop agent are required.
