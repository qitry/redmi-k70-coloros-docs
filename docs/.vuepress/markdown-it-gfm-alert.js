// GitHub 风格 Alert（GFM）：> [!WARNING] 等
// VuePress 1.x 内置 markdown-it 8，没有现成插件兼容，自己做 token 变换。
const TITLES = {
  NOTE: '说明',
  TIP: '提示',
  IMPORTANT: '重要',
  WARNING: '注意',
  CAUTION: '警告',
}

module.exports = function gfmAlertPlugin(md) {
  md.core.ruler.after('block', 'gfm_alert', (state) => {
    const tokens = state.tokens
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i].type !== 'blockquote_open') continue
      const inline = tokens[i + 2]
      if (!inline || inline.type !== 'inline') continue
      const match = inline.content.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*\n?/)
      if (!match) continue
      const kind = match[1].toLowerCase()

      // 找配对的 blockquote_close
      let depth = 0
      let close = -1
      for (let j = i; j < tokens.length; j++) {
        if (tokens[j].type === 'blockquote_open') depth++
        if (tokens[j].type === 'blockquote_close' && --depth === 0) {
          close = j
          break
        }
      }
      if (close === -1) continue

      tokens[i].tag = 'div'
      tokens[i].attrJoin('class', `gfm-alert gfm-alert-${kind}`)
      tokens[close].tag = 'div'

      // 去掉 [!TYPE] 标记，正文为空时连段落一起去掉
      inline.content = inline.content.slice(match[0].length)
      if (inline.children && inline.children.length) {
        inline.children[0].content = inline.children[0].content.replace(
          /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*\n?/,
          ''
        )
      }

      // 标题由 CSS ::before 按类型生成（见 styles/index.styl）
      i = close
    }
    return true
  })
}
