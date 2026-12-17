# Plugins

Every plugin lives in its own folder here. Each one is a Claude Code plugin,
and the repository root is also a pi package that loads the same folders.
Write a skill once and both harnesses read it. Only manifests, hooks, agents
and extensions are specific to one harness.

## Layout

```
plugins/<name>/
├── README.md                    what it does, which harnesses it supports
├── .claude-plugin/plugin.json   Claude: name, version, description
├── skills/<skill>/SKILL.md      shared: read by Claude and pi
│   ├── references/              docs the skill reads only when it needs them
│   ├── scripts/                 programs the skill runs
│   └── assets/
├── scripts/                     shared: programs the harness adapters call
├── hooks/hooks.json             Claude: command hooks, or a mod's modules
├── agents/<agent>.md            Claude: subagents
├── commands/<command>.md        Claude: slash commands
├── .mcp.json                    Claude: MCP servers
└── pi/extensions/<name>.ts      pi: extensions (hooks, commands, UI)
```

Two root files point at these folders:

- `.claude-plugin/marketplace.json` has one entry per plugin, with
  `"source": "./plugins/<name>"`.
- `package.json` uses globs under `pi`, so a new plugin needs no change there:

  ```json
  "pi": {
    "skills": ["./plugins/*/skills"],
    "extensions": ["./plugins/*/pi/extensions/*.ts"]
  }
  ```

## Rules

1. **One plugin per folder, listed in the marketplace.** A plugin groups
   resources that belong together, such as the Rails agents and the Rails
   migration hook.
2. **Skills are the shared core.** Keep `SKILL.md` portable:
   - Use only the Agent Skills frontmatter: `name` and `description`.
   - Make `name` match the folder name.
   - Say "the agent", not "Claude".
   - Point to bundled files with paths relative to the skill folder.
3. **Each harness gets only a thin adapter.** When a behaviour should work in
   both harnesses, put the logic in `scripts/`. Then `hooks/hooks.json` (Claude)
   and `pi/extensions/*.ts` (pi) each call that script. Shared scripts must not
   read `CLAUDE_*` variables. They find their own directory and get their data
   folder from an argument or a neutral variable. The adapter maps
   `CLAUDE_PLUGIN_ROOT` and `CLAUDE_PLUGIN_DATA` onto that argument or variable.
4. **Keep harness-specific files in their marked places.** Claude-only files go
   in `.claude-plugin/`, `hooks/`, `agents/`, `commands/` and `.mcp.json`.
   pi-only files go in `pi/`. Don't put harness-specific files anywhere else.
5. **Say what each harness gets.** The plugin README states which parts load
   in Claude, which load in pi, and which load in neither.
6. **pi extensions don't bundle the host.** Import `@earendil-works/pi-*` and
   `typebox` without installing them. If a package is needed, list it in the
   root `package.json` as a `peerDependency` with range `"*"`.
7. **Reference third-party plugins; don't copy them.** Add them to the
   marketplace with a `url` or `git-subdir` source pinned to a `sha`.
   pi doesn't get them through this package.

## Add a plugin

1. `cp -R templates/<template> plugins/<name>`
2. Rename `name` in `.claude-plugin/plugin.json`, in each `SKILL.md`, and in the
   extension file.
3. Add the plugin to `.claude-plugin/marketplace.json`.
4. Check it:
   - `claude plugin validate plugins/<name>`
   - `claude plugin validate .`
   - `pi -e .` (loads the repository's skills and extensions once)
