#!/bin/sh
# Reads markdown on stdin and shows it with mdd in a floating Rex layer
# over the window that holds this Claude session's block.
set -eu

: "${REX_BLOCK:?not running inside a Rex terminal}"

dir="${CLAUDE_PLUGIN_DATA:-${TMPDIR:-/tmp}}"
mkdir -p "$dir"
file="$dir/reply-$(date +%s).md"
cat >"$file"

# Keep only the ten newest replies.
ls -t "$dir"/reply-*.md 2>/dev/null | tail -n +11 | xargs rm -f 2>/dev/null || true

jq -n --arg file "$file" '{
  bounds: [0.25, 0.0, 0.5, 1],
  focus: true,
  layout: { block: {
    flavor: "com.superlogical.terminal.shell",
    label: "reply",
    options: { command: ["mdd", $file] }
  } }
}' | rex api call -s "$REX_BLOCK" session.new_layer -
