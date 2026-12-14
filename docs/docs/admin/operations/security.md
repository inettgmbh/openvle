---
id: security
sidebar_label: Sicherheit
sidebar_position: 25
status: finished
tags:
  - operations
  - security
---

# Sicherheit {#security}

## Sicherheitslücken melden {#reporting}

Melde Schwachstellen in OpenVLE per E-Mail an [security@inett.de](mailto:security@inett.de), nicht als öffentliches Issue. Was eine Meldung enthalten soll, welche Tests erlaubt sind und wie wir antworten, regelt die Richtlinie der inett GmbH: [Sicherheitslücken melden](https://www.inett.de/sicherheitsluecken-melden) ([English](https://www.inett.de/report-security-vulnerabilities)).

Zu OpenVLE gehören der Code im [Repository](https://github.com/inettgmbh/openvle), die offiziellen Images unter `ghcr.io/inettgmbh/openvle` und diese Dokumentation. Teste nur gegen eine Installation, die du selbst betreibst. Installationen anderer Betreiber sind nicht erfasst.

## Unterstützte Versionen {#supported-versions}

Sicherheitskorrekturen erscheinen nur für die neueste Minor-Version, als Patch-Release darauf. Ältere Minor-Versionen erhalten keine Korrekturen mehr. Aktualisiere auf das neueste Release, siehe [Releases](https://github.com/inettgmbh/openvle/releases).

## Sicherheitsupdates {#security-updates}

Sicherheitskorrekturen stehen im [Changelog](../../changelogs/changelogs/index.mdx) unter den Fehlerbehebungen. Schwachstellen in OpenVLE selbst veröffentlichen wir zusätzlich als [GitHub Security Advisory](https://github.com/inettgmbh/openvle/security/advisories).

Betreiber mit einem OpenVLE-Servicevertrag benachrichtigen wir bei Sicherheitsupdates direkt. Wie du aktualisierst, steht unter [Updates](updates.md).
