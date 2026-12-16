# @countinghouse/ch-step-report

countinghouse step module: the CI triage result assembled, with its summary, every failed job of the run, and a fixed field order.

**Status: preview.** Runs on [countinghouse](https://github.com/mchen6/countinghouse)
8.0 or later. A step module of the countinghouse client packs: a `part`, loaded by a scenario and never listed to the model on its own.

Part of the countinghouse client packs. Each package has its own repository. The family's design and plan are in
[ch-packs](https://github.com/mchen6/ch-packs) (public); the end-to-end acceptance test, which installs every package
and calls the tool, runs in [ch-local](https://github.com/mchen6/ch-local)'s CI.

Names from the workflow file or from git (job and step names, the workflow's name, the branch) are cleaned before the model reads them: each character of countinghouse's hidden-character class (the C0 and C1 controls, the line and paragraph separators, the bidi controls, the zero-width and filler characters, the soft hyphen, the variation selectors, the tag characters, a lone surrogate) becomes a space, as the runtime cleans a module's text. Most emoji sequences (not keycaps), a joiner between two letters and the England, Scotland and Wales flags stay whole; a name over 200 characters is cut after that, and the cut can fall inside one of them. A name of only hidden characters becomes "(withheld: it holds only hidden characters)".

## E-mail addresses

An address is an @ followed by a host with a dot whose last label is letters (any script, two or more, or an IDN's xn--), so a version pin (react@16.8.0) or an IP host is none, a second @ after a URL's user name is one, so is an @ after a redacted address (<email>) in its run, or one whose host is followed by ':' and a non-digit (a password: svc@db:hunter2@x); not addresses: a URL's user name right after a listed scheme's :// (ssh, git, http(s), ftp, sftp, postgres, mysql, mongodb, redis, amqp, ldap, smtp, imap and their secure forms), an @ right after one of ch-step-redact's own tags (<basicAuth>@, <githubToken>@), git's own user before a path or its password prompt (git@host:, git@host's), and an image digest (image@sha256: with 64 hex characters, or @sha512: with 128, also when the cut splits the hex), unless a password follows it.

## Development

```
npm ci
npm test
npm run validate   # packs the module and runs countinghouse-validate on the tarball
```

Pure JavaScript, no native module. Node 22.16 or later, as countinghouse.
CI runs Node 24 on Linux, macOS and Windows, and Node 22.16, the floor, on Linux.

## Publishing

Releases are published by `.github/workflows/publish.yml` under npm
trusted publishing: a `v<version>` tag on a `main` commit whose
package.json carries that version. No npm token exists anywhere and no 2FA
code is typed for a release. One-time setup on npmjs.com, by the
maintainer: the package is first published by hand, as a placeholder: in an empty
directory, a package.json holding only name, version "0.0.1-placeholder.0"
and description "Placeholder for the first release; not for use. Install a
released version.", then `npm publish --access public --tag placeholder`
(2FA). The one-time placeholder publish uses a throwaway pre-release
version (e.g. 0.0.1-placeholder.0) under a dist-tag other than latest
(e.g. `--tag placeholder`), never the release's version; deprecate it once
the real version is out. Then check `npm dist-tag ls <package>`: if
`latest` names the placeholder, `npm install <package>` installs it until
the real version is published (publishing the real version without
`--tag` moves `latest` to it), so publish the real version before the
package's name is given to anyone. Then **Settings → Trusted publishing → GitHub
Actions** with owner `mchen6`, repository `ch-step-report`, workflow
`publish.yml`, environment `npm-release`, allowing `npm publish` as well as
`npm stage publish`;
then **Settings → Publishing access → Require two-factor authentication
and disallow tokens**. A new trusted-publisher configuration must publish
once within two days or it expires. The publish job runs in the
repository's `npm-release` environment and waits there for the
maintainer's approval before it publishes.

## License

Apache-2.0.
