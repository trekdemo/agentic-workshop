# rex-reader

Opens the agent's last reply in a floating Rex window
rendered with [mdd](https://mddog.dev). Works only inside a Rex terminal.

| Harness | What loads |
| --- | --- |
| Claude | `/read`, a "Read in Rex" button above the prompt for long replies, and a button on long messages (`hooks/register.tsx`) |
| pi | `/read`, and a widget above the editor that points at `/read` after a long reply (`pi/extensions/rex-reader.ts`) |

Both harnesses call `scripts/open-reader.sh`, which keeps the last ten
replies in its data folder.
