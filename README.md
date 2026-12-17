# OpenDive

**Turn what you see on your Mac into a tool you can keep.**

[简体中文](README.zh-CN.md) · [Roadmap](https://github.com/Nyarlathoteppppp/OpenDive/issues/1) · [Pick a task](https://github.com/Nyarlathoteppppp/OpenDive/issues?q=is%3Aissue%20is%3Aopen%20no%3Aassignee%20label%3A%22help%20wanted%22) · [Contributing](CONTRIBUTING.md)

OpenDive is an open-source AI desktop assistant in early development. We’re starting on macOS with a simple idea. When you point at something and ask for help, you should be able to use the result right where you are and bring it back tomorrow.

## The first experience we’re building

1. **Circle a pricing table.** Say “What would this cost for 100 requests a day?”
2. **Try different inputs.** A small calculator appears beside the table. Check the prices against the source and drag a slider to change usage. The math runs locally.
3. **Keep the calculator.** Open a different provider’s page and reuse the same tool with new prices. Share the calculator with a teammate without sending them your screenshot.

The first extension we want someone to share is a [Lens](https://github.com/Nyarlathoteppppp/OpenDive/issues/18), a description of the controls, inputs and calculations that make up a tool. A [paper’s formula](https://github.com/Nyarlathoteppppp/OpenDive/issues/5) gives us a second test. Can that same renderer build an interactive experiment?

## What’s here today

This is a **developer checkout** based on [Freefall v0.3.0](https://github.com/walidboulanouar/freefall/tree/8fc22dd0255aebf05d1aa777dd2920ebdcdd472a). It includes the Swift macOS client, the Python agent and their protocol. The Lens experience above is planned. There is no OpenDive installer yet.

The inherited app still uses Freefall’s name, local settings, Keychain service and update configuration. Until [app isolation](https://github.com/Nyarlathoteppppp/OpenDive/issues/17) is complete, use the build and test commands below. Running the installer or `make app` can change an existing Freefall setup.

### Build and test on macOS

Use macOS 14 or later with a Swift 6 toolchain. These checks compile the client and run offline tests without launching a desktop session.

```sh
git clone https://github.com/Nyarlathoteppppp/OpenDive.git
cd OpenDive
swift build --package-path app --product FreefallApp
app/scripts/test.sh --filter 'FreefallCoreTests|history'
```

## Make a first contribution

| Task | What you’ll work on |
| --- | --- |
| [Estimate monthly cost](https://github.com/Nyarlathoteppppp/OpenDive/issues/19) | A small Swift calculation with synthetic prices |
| [Explore temperature](https://github.com/Nyarlathoteppppp/OpenDive/issues/20) | Stable probabilities for a slider and chart |
| [Search task history](https://github.com/Nyarlathoteppppp/OpenDive/issues/21) | A local search over notes and visible steps |
| [Split a selection across displays](https://github.com/Nyarlathoteppppp/OpenDive/issues/22) | Geometry for monitors with different pixel scales |

Check the issue for existing claims and leave a short plan. [The contribution guide](CONTRIBUTING.md) explains how to verify your change. These tasks need no paid API, microphone or screen access.

## Credits

OpenDive is independently maintained. We build on the work of the [Freefall contributors](https://github.com/walidboulanouar/freefall/graphs/contributors) and preserve their Git history and [MIT license](LICENSE). The upstream version numbers and benchmarks describe Freefall. OpenDive has no affiliation with OpenAI.
