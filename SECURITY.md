# Security Policy

## Reporting a vulnerability

Report vulnerabilities in OpenVLE by email to [security@inett.de](mailto:security@inett.de). Please do not open a public issue.

What a report should contain, which testing is allowed and what you can expect from us is set out in the inett GmbH policy:

- English: [Reporting security vulnerabilities](https://www.inett.de/report-security-vulnerabilities)
- German: [Sicherheitslücken melden](https://www.inett.de/sicherheitsluecken-melden)

## Scope

The policy covers OpenVLE as published by inett GmbH:

- the code in this repository (`backend/`, `frontend/`, `docs/`)
- the official container images `ghcr.io/inettgmbh/openvle/{backend,frontend,docs}`
- the documentation at [docs.openvle.org](https://docs.openvle.org)

Test only against an installation you operate yourself. OpenVLE installations run by others are not covered.

## Supported versions

Security fixes are released only for the latest minor version, as a patch release on top of it. Older minor versions receive no fixes; upgrade to the latest release listed on the [releases page](https://github.com/inettgmbh/openvle/releases).

## How fixes are published

Security fixes ship as patch releases and are listed under Bug Fixes in the [CHANGELOG](CHANGELOG.md). Vulnerabilities in OpenVLE itself are also published as [GitHub security advisories](https://github.com/inettgmbh/openvle/security/advisories).
