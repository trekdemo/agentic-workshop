# Agentic Workshop

My own Claude Code/Pi plugins and skills. The repository is a plugin
marketplace; every plugin lives under `plugins/` and is listed in
`.claude-plugin/marketplace.json`.

## Usage with Claude Code

Clone the repository and run `bin/setup` to install every plugin (see
[Set up my laptops](#set-up-my-laptops)):

```sh
gh repo clone trekdemo/agentic-workshop
cd agentic-workshop
bin/setup
```

Or, from the clone, add the marketplace yourself and install only the plugins
you want:

```sh
claude plugin marketplace add .
claude plugin install rex-reader@agentic-workshop
```

A marketplace added from a folder is read from that folder: edit a plugin here
and run `/reload-plugins` in a session to pick up the change.

## Usage with Pi

The repository is also a [pi](https://github.com/earendil-works/pi) package.
Install it from GitHub or from a clone:

```sh
pi install git:github.com/trekdemo/agentic-workshop
pi install .
```

`bin/setup-pi` runs the second one for you (see below). pi reads the skills
from the clone, so a `git pull` needs no reinstall.

pi loads every `plugins/*/skills` folder and every
`plugins/*/pi/extensions/*.ts` file, declared under `pi` in `package.json`.
Claude hooks, agents and mods don't load in pi, and neither do the referenced
plugins: `bin/setup-pi` installs only this repository.

## Plugins

### Own

| Plugin | What it does |
| --- | --- |
| `trekdemo` | My own skills: `coding`, `commit-messages` |
| `rex-reader` | Read-in-Rex buttons and `/read`: open a reply in a floating Rex window rendered with mdd |
| `rails` | Ruby/Rails agents, and a hook that makes Claude run `bin/rails generate migration` instead of writing migration files |

### References

| Plugin | What it does |
| --- | --- |
| `mattpocock-skills` | Reference: [mattpocock/skills](https://github.com/mattpocock/skills) |
| `atomic-commits` | Reference: [thoughtbot/atomic-commits-plugin](https://github.com/thoughtbot/atomic-commits-plugin) |
| `find-skills` | Reference: `skills/find-skills` in [vercel-labs/skills](https://github.com/vercel-labs/skills) |
| `plannotator` | Reference: Plannotator skills from [backnotprop/plannotator](https://github.com/backnotprop/plannotator) (needs the `plannotator` CLI) |
| `playwright-cli` | Reference: `skills/playwright-cli` in [microsoft/playwright-cli](https://github.com/microsoft/playwright-cli) |
| `iterate-on-docs` | Reference: [jessitron/iterate-on-docs](https://github.com/jessitron/iterate-on-docs): refine a document by trading turns with Claude |

## Set up my laptops

`bin/setup` installs everything at once. It points git at the repo's hooks,
then runs `bin/setup-<harness>` for every harness on the laptop.

Rerun it after a `git pull` to install new plugins and move referenced ones to
their new pins. It never uninstalls anything: remove a plugin the marketplace
no longer lists with `claude plugin uninstall <name>@agentic-workshop`. Each
`bin/setup-<harness>` also runs on its own.

## Add a plugin

See [`plugins/README.md`](plugins/README.md) for the plugin layout, the rules
for sharing code between Claude and pi, and the steps to add a plugin.
Start from `templates/skill-pack` (skills) or `templates/mod` (hooks and
extensions).
