# claude-workshop

My own Claude Code plugins: mods (hooks modules that change Claude's interface
or behaviour) and skills. The repository is a plugin marketplace; every plugin
lives under `plugins/` and is listed in `.claude-plugin/marketplace.json`.

## Installation

```sh
claude plugin marketplace add ~/projects/claude-workshop
claude plugin install rex-reader@claude-workshop
```

A marketplace added from a folder is read from that folder: edit a plugin here
and run `/reload-plugins` in a session to pick up the change.

## Use with pi

The repository is also a [pi](https://github.com/earendil-works/pi) package.
Install it from GitHub or from a clone:

```sh
pi install git:github.com/trekdemo/claude-workshop
pi install ~/projects/claude-workshop
```

`bin/setup-pi` runs the second one for you (see below). pi reads the skills
from the clone, so a `git pull` needs no reinstall.

pi loads every `plugins/*/skills` folder and every
`plugins/*/pi/extensions/*.ts` file, declared under `pi` in `package.json`.
Claude hooks, agents and mods don't load in pi, and neither do the referenced
plugins: `bin/setup-pi` installs only this repository.

## Plugins

| Plugin | What it does |
| --- | --- |
| `rex-reader` | Read-in-Rex buttons and `/read`: open a reply in a floating Rex window rendered with mdd |
| `trekdemo` | My own skills: `coding`, `commit-messages` |
| `mattpocock-skills` | Reference: [mattpocock/skills](https://github.com/mattpocock/skills) |
| `atomic-commits` | Reference: [thoughtbot/atomic-commits-plugin](https://github.com/thoughtbot/atomic-commits-plugin) |
| `find-skills` | Reference: `skills/find-skills` in [vercel-labs/skills](https://github.com/vercel-labs/skills) |
| `rails` | Ruby/Rails agents, and a hook that makes Claude run `bin/rails generate migration` instead of writing migration files |
| `plannotator` | Reference: Plannotator skills from [backnotprop/plannotator](https://github.com/backnotprop/plannotator) (needs the `plannotator` CLI) |
| `playwright-cli` | Reference: `skills/playwright-cli` in [microsoft/playwright-cli](https://github.com/microsoft/playwright-cli) |
| `iterate-on-docs` | Reference: [jessitron/iterate-on-docs](https://github.com/jessitron/iterate-on-docs): refine a document by trading turns with Claude |

## Set up my laptops

`bin/setup` installs everything at once. It points git at the repo's hooks,
then runs `bin/setup-<harness>` for every harness on the laptop. A harness
counts when `<harness> --version` works; the others are skipped.

- `bin/setup-claude` registers the folder as the `claude-workshop` marketplace
  and installs or updates every plugin listed in
  `.claude-plugin/marketplace.json`.
- `bin/setup-pi` installs the clone as a pi package.

Rerun it after a `git pull` to install new plugins and move referenced ones to
their new pins. It never uninstalls anything: remove a plugin the marketplace
no longer lists with `claude plugin uninstall <name>@claude-workshop`. Each
`bin/setup-<harness>` also runs on its own.

## Add a plugin

See [`plugins/README.md`](plugins/README.md) for the plugin layout, the rules
for sharing code between Claude and pi, and the steps to add a plugin.
Start from `templates/skill-pack` (skills) or `templates/mod` (hooks and
extensions).
