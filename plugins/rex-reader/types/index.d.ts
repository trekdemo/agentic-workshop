export type Reply = string

declare module 'claude-code' {
  interface PluginState {
    'rex-reader': { lastReply: Reply }
  }
}
