# OpenDive

**Turn what you see on your Mac into a tool you can keep.**

[简体中文](README.zh-CN.md) · [Roadmap](https://github.com/Nyarlathoteppppp/OpenDive/issues/1) · [Pick a task](https://github.com/Nyarlathoteppppp/OpenDive/issues?q=is%3Aissue%20is%3Aopen%20no%3Aassignee%20label%3A%22help%20wanted%22) · [Contributing](CONTRIBUTING.md)

OpenDive is an open-source AI desktop assistant in early development. We’re starting on macOS with a simple idea. When you point at something and ask for help, you should be able to use the result right where you are and bring it back tomorrow.

## Try OpenDive in DeepSeek Harness

[Install the macOS plugin from Discover](integrations/deepseek-harness/MARKET.md#english) · [Tools and privacy](integrations/deepseek-harness/README.md)

> “Pin a four-step presentation checklist with OpenDive. Open slides, check screen sharing, test sound, then mute notifications.”

Check two items off while working in other apps. Back in the same conversation, ask **“What’s left? Walk me through the next step.”** Harness can read the checklist on request. The panel needs no screen recording, Accessibility permissions or separate API key. Optional on-screen guidance connects to a running desktop agent after confirmation.

## What we’re building next

Circle a formula in a paper and ask for a slider that changes its temperature parameter. Watch the probability bars change as you drag. The goal is to [keep that tool](https://github.com/Nyarlathoteppppp/OpenDive/issues/18) and reuse it with other inputs. The first [Lens experiments](https://github.com/Nyarlathoteppppp/OpenDive/issues/2) include a probability chart and a usage calculator.

## What’s here today

This is a **developer checkout** based on [Freefall v0.3.0](https://github.com/walidboulanouar/freefall/tree/8fc22dd0255aebf05d1aa777dd2920ebdcdd472a). It includes the Swift macOS client, the Python agent and their protocol. The standalone OpenDive desktop app is still in development.

The inherited app still uses Freefall’s name, local settings, Keychain service and update configuration. Until [app isolation](https://github.com/Nyarlathoteppppp/OpenDive/issues/17) is complete, use the build and test commands below. Running the installer or `make app` can change an existing Freefall setup.

### Build and test on macOS

Use macOS 14 or later with a Swift 6 toolchain. These checks compile the client and run offline tests without launching a desktop session.

```sh
git clone https://github.com/Nyarlathoteppppp/OpenDive.git
cd OpenDive
swift build --package-path app --product FreefallApp
app/scripts/test.sh --filter 'FreefallCoreTests|history'
```

## Contribute

See the [roadmap](https://github.com/Nyarlathoteppppp/OpenDive/issues/1) and [contribution guide](CONTRIBUTING.md). A useful first report includes one example input, the expected behavior and what happened on your Mac.

## Credits

OpenDive is independently maintained. We build on the work of the [Freefall contributors](https://github.com/walidboulanouar/freefall/graphs/contributors) and preserve their Git history and [MIT license](LICENSE). The upstream version numbers and benchmarks describe Freefall. OpenDive has no affiliation with OpenAI.
