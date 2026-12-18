# rex-reader

Opens the agent's replies in a floating Rex window rendered with
[mdd](https://mddog.dev). Works only inside a Rex terminal.

| Harness | What loads |
| --- | --- |
| Claude | an "Open in mdd" button under each of Claude's messages (`hooks/register.tsx`) |
| pi | `/read`, and a widget above the editor that points at `/read` after a long reply (`pi/extensions/rex-reader.ts`) |

Both harnesses call `scripts/open-reader.sh`, which keeps the last ten
replies in its data folder.
