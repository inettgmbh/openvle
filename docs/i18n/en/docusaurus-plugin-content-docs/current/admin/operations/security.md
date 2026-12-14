---
id: security
sidebar_label: Security
sidebar_position: 25
status: finished
tags:
  - operations
  - security
---

# Security {#security}

## Reporting vulnerabilities {#reporting}

Report vulnerabilities in OpenVLE by email to [security@inett.de](mailto:security@inett.de), not as a public issue. What a report should contain, which testing is allowed and how we respond is set out in the inett GmbH policy: [Reporting security vulnerabilities](https://www.inett.de/report-security-vulnerabilities) ([Deutsch](https://www.inett.de/sicherheitsluecken-melden)).

OpenVLE covers the code in the [repository](https://github.com/inettgmbh/openvle), the official images under `ghcr.io/inettgmbh/openvle` and this documentation. Test only against an installation you operate yourself. Installations run by others are not covered.

## Supported versions {#supported-versions}

Security fixes are released only for the latest minor version, as a patch release on top of it. Older minor versions receive no fixes. Upgrade to the latest release, see [Releases](https://github.com/inettgmbh/openvle/releases).

## Security updates {#security-updates}

Security fixes are listed in the [changelog](../../changelogs/changelogs/index.mdx) under bug fixes. Vulnerabilities in OpenVLE itself are also published as a [GitHub security advisory](https://github.com/inettgmbh/openvle/security/advisories).

Operators with an OpenVLE service contract are notified of security updates directly. How to update is described under [Updates](updates.md).
