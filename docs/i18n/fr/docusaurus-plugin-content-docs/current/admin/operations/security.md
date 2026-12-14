---
id: security
sidebar_label: Sécurité
sidebar_position: 25
status: finished
tags:
  - operations
  - security
---

# Sécurité {#security}

## Signaler une vulnérabilité {#reporting}

Signalez les vulnérabilités d'OpenVLE par e-mail à [security@inett.de](mailto:security@inett.de), et non dans un ticket public. Le contenu d'un signalement, les tests autorisés et notre manière de répondre sont définis dans la politique d'inett GmbH : [Reporting security vulnerabilities](https://www.inett.de/report-security-vulnerabilities) ([Deutsch](https://www.inett.de/sicherheitsluecken-melden)).

OpenVLE comprend le code du [dépôt](https://github.com/inettgmbh/openvle), les images officielles sous `ghcr.io/inettgmbh/openvle` et cette documentation. Ne testez que sur une installation que vous exploitez vous-même. Les installations exploitées par d'autres ne sont pas couvertes.

## Versions prises en charge {#supported-versions}

Les correctifs de sécurité ne sont publiés que pour la dernière version mineure, sous forme de version corrective. Les versions mineures antérieures ne reçoivent plus de correctifs. Passez à la dernière version, voir [Releases](https://github.com/inettgmbh/openvle/releases).

## Mises à jour de sécurité {#security-updates}

Les correctifs de sécurité figurent dans le [changelog](../../changelogs/changelogs/index.mdx) parmi les corrections. Les vulnérabilités d'OpenVLE elles-mêmes sont en outre publiées sous forme de [GitHub Security Advisory](https://github.com/inettgmbh/openvle/security/advisories).

Les exploitants disposant d'un contrat de service OpenVLE sont informés directement des mises à jour de sécurité. La procédure de mise à jour est décrite sous [Mises à jour](updates.md).
