import type { Register } from 'claude-code'

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    $.ui.toast('my-mod loaded')
    return next(e)
  })
}
