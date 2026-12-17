# Security and privacy during development

The macOS client can capture screen content, record audio and send input to other apps. A live session can send data to the model and decision providers you configure. Local history and logs can contain private text. The [upstream security notes](https://github.com/walidboulanouar/freefall/blob/8fc22dd0255aebf05d1aa777dd2920ebdcdd472a/SECURITY.md) describe the inherited implementation.

For starter tasks, use [offline checks](CONTRIBUTING.md#check-a-change) and synthetic data. They require no desktop permissions. The installer, identity and update settings still belong to Freefall. See [the isolation work](https://github.com/Nyarlathoteppppp/OpenDive/issues/17) before packaging or installing a build.

## Reporting a vulnerability

Keep exploit details and sensitive material out of public issues. If private reporting is unavailable, request a private contact from the maintainer without describing the vulnerability. For an issue that also affects Freefall, consult [its current security policy](https://github.com/walidboulanouar/freefall/security/policy).
