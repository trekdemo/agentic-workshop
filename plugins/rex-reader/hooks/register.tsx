import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

/** The main loop's latest final answer, the text the reader opens. */
const lastReply = atom({ plugin: 'rex-reader', key: 'lastReply' } as const, '')

/** Replies shorter than this many lines don't get the band button. */
const MIN_LINES = 15

/** Message blocks shorter than this many lines don't get their own button. */
const MESSAGE_MIN_LINES = 8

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

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'read',
      description: "Open Claude's last reply in a floating Rex window (mdd)",
    })
    return next(e)
  })

  on('command.run', { command: 'read' }, async $ => {
    await openReader($, await read($, lastReply))
    return { text: '' }
  })

  on('turn.complete', async ($, e, next) => {
    if (e.agentId === undefined && e.answer.trim() !== '') {
      await update($, lastReply, () => e.answer)
    }
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const text = await read($, lastReply)
    if (e.props.hasSurvey || text.split('\n').length < MIN_LINES) {
      return next(e)
    }
    const { Box, Button, Text } = $.ui.resolve(e)
    return (
      <Box gap="sm">
        <Text dimColor>Long reply</Text>
        <Button key="read" label="Read in Rex" onPress={() => openReader($, text)} />
      </Box>
    )
  })

  on('ui.render', { component: 'AssistantMessage' }, async ($, e, next) => {
    const { text, isSummary } = e.props
    if (isSummary || text.split('\n').length < MESSAGE_MIN_LINES) {
      return next(e)
    }
    const row = await next(e)
    const { Box, Button } = $.ui.resolve(e)
    return (
      <Box flexDirection="column">
        {row}
        <Box paddingLeft={2}>
          <Button key="read" plain label="↗ Read in Rex" onPress={() => openReader($, text)} />
        </Box>
      </Box>
    )
  })
}
