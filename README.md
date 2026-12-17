# claude-workshop

My own Claude Code plugins: mods (hooks modules that change Claude's interface
or behaviour) and skills. The repository is a plugin marketplace; every plugin
lives under `plugins/` and is listed in `.claude-plugin/marketplace.json`.

## Layout

```
.claude-plugin/marketplace.json   the catalog: one entry per plugin
plugins/<name>/                   one plugin per folder
  .claude-plugin/plugin.json      name, version, description
  hooks/                          a mod's hooks module (hooks.json + register.tsx)
  skills/<skill>/SKILL.md         skills the plugin ships
templates/mod/                    starting point for a new mod
templates/skill-pack/             starting point for a plugin of skills
```

## Install locally

```sh
claude plugin marketplace add ~/projects/claude-workshop
claude plugin install rex-reader@claude-workshop
```

A marketplace added from a folder is read from that folder: edit a plugin here
and run `/reload-plugins` in a session to pick up the change.

## Add a plugin

1. `cp -R templates/mod plugins/<name>` (or `templates/skill-pack`).
2. Set `name` in its `.claude-plugin/plugin.json`.
3. Add an entry to `.claude-plugin/marketplace.json` with
   `"source": "./plugins/<name>"`.
4. `claude plugin validate plugins/<name>` and `claude plugin validate .`

## Plugins

| Plugin | What it does |
| --- | --- |
| `rex-reader` | Read-in-Rex buttons and `/read`: open a reply in a floating Rex window rendered with mdd |
| `my-skills` | My own skills: `coding`, `commit-messages` |
| `mattpocock-skills` | Reference: [mattpocock/skills](https://github.com/mattpocock/skills) |
| `atomic-commits` | Reference: [thoughtbot/atomic-commits-plugin](https://github.com/thoughtbot/atomic-commits-plugin) |
| `find-skills` | Reference: `skills/find-skills` in [vercel-labs/skills](https://github.com/vercel-labs/skills) |
