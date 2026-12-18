import type { EngineInterface, Register } from 'claude-code'

async function openReader($: EngineInterface, text: string) {
  if (!text) {
    $.ui.toast('No reply to open yet')
    return
  }
  const env = await $.process.hookEnv()
  const result = await $.process.run(
    ['sh', '-c', 'exec "$CLAUDE_PLUGIN_ROOT/scripts/open-reader.sh" "$CLAUDE_PLUGIN_DATA"'],
    { env, stdin: text },
  )
  if (result.exitCode !== 0) {
    $.ui.toast(`Reader failed: ${result.stderr.trim() || `exit ${result.exitCode}`}`)
  }
}

const BUTTON_LABEL = "Open in mdd"

export const register: Register = on => {
  on('ui.render', { component: 'AssistantMessage' }, async ($, e, next) => {
    const { text, isSummary } = e.props
    if (isSummary) { return next(e) }

    const row = await next(e)
    const { Box, Button } = $.ui.resolve(e)
    return (
      <Box flexDirection="column">
        {row}
        <Box paddingLeft={2}>
          <Button key="read" label={BUTTON_LABEL} onPress={() => openReader($, text)} />
        </Box>
      </Box>
    )
  })
}
