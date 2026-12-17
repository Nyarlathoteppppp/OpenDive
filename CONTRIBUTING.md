# Contributing to OpenDive

English and Chinese are both welcome. 可以直接用中文认领任务、讨论方案或提交 PR。

## Claim a task

1. Find an [unassigned issue that needs help](https://github.com/Nyarlathoteppppp/OpenDive/issues?q=is%3Aissue%20is%3Aopen%20no%3Aassignee%20label%3A%22help%20wanted%22). The [good first issue](https://github.com/Nyarlathoteppppp/OpenDive/labels/good%20first%20issue) label marks a small, self-contained change.
2. Look for an active claim or linked PR. Leave a comment describing your scope and one way to test it. A maintainer assigns the issue manually so other contributors can see who is working on it.
3. Fork the repository, create a branch from `main` and open a focused PR. If you have to stop, leave a short progress note so someone else can pick it up.

> I’d like to take #21. I’ll update the local history filter and test note-only matches, duplicate hits and hidden selections.

> 我想认领 #21。准备改历史搜索，测试只命中笔记、重复命中和选中项被过滤的情况。

AI-assisted contributions are welcome. Read the diff, remove unrelated edits, and run the relevant checks yourself. Include a short explanation of what changed, a reproducible example and anything you could not verify. A failing case is useful even if you don’t have a patch.

## Where to work

| Path | Responsibility |
| --- | --- |
| `app/Sources/FreefallCore/` | Pure Swift logic, geometry and protocol types |
| `app/Sources/FreefallClient/` | macOS capture, audio, overlays and input |
| `app/Sources/FreefallApp/` | Menu bar app, settings and history |
| `app/Tests/` | Swift tests grouped by target |
| `src/freefall/` and `tests/` | Python agent, providers, safety logic and tests |
| `protocol/` | Client and agent message format |

These names come from [Freefall v0.3.0](https://github.com/walidboulanouar/freefall/tree/8fc22dd0255aebf05d1aa777dd2920ebdcdd472a). Keep internal renames and packaging changes separate from feature work. The Freefall workflows and website installer under `tests/fixtures/freefall/` are inputs for upstream packaging tests. The OpenDive macOS check runs manually from GitHub Actions.

## Check a change

From the repository root on macOS 14+ with Swift 6, run the commands relevant to the change.

```sh
swift build --package-path app --product FreefallApp
app/scripts/test.sh --filter 'FreefallCoreTests|history'
```

You can also use the focused test filter in your issue. Check that the output lists your test and reports a nonzero test count. The application, a Python server and model credentials are unnecessary for these starter tasks.

Use synthetic examples. Keep real screenshots, private text, credentials and local run logs out of issues, PRs and AI prompts. See [security notes](SECURITY.md) before testing live capture or input.

## Propose a new task

Share the user action, expected result and a small example others can reproduce. If the work spans multiple components, suggest one independently testable slice and link its parent on the [roadmap](https://github.com/Nyarlathoteppppp/OpenDive/issues/1). For a Lens, describe the inputs, what the user can change, and the output they should see. The extension format is still being designed.
