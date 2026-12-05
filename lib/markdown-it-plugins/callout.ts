type MarkdownToken = {
  info: string
  markup?: string
  map?: [number, number]
}

type BlockRuleState = {
  bMarks: number[]
  blkIndent: number
  bsCount: number[]
  eMarks: number[]
  line: number
  lineMax: number
  md: {
    block: {
      ruler: {
        getRules: (name: string) => BlockRule[]
      }
      tokenize: (
        state: BlockRuleState,
        startLine: number,
        endLine: number,
      ) => void
    }
    renderer: {
      rules: Record<string, RendererRule>
    }
    utils: {
      isSpace: (code: number) => boolean
    }
  }
  parentType: string
  push: (type: string, tag: string, nesting: number) => MarkdownToken
  sCount: number[]
  src: string
  tShift: number[]
}

type BlockRule = (
  state: BlockRuleState,
  startLine: number,
  endLine: number,
  silent: boolean,
) => boolean

type RendererRule = (
  tokens: MarkdownToken[],
  idx: number,
  options: unknown,
  env: unknown,
  self: unknown,
) => string

type MarkdownInstance = {
  block: {
    ruler: {
      at: (name: string, rule: BlockRule) => void
    }
  }
  renderer: {
    rules: Record<string, RendererRule>
  }
}

const calloutToClassMap = {
  note: 'info',
  tip: 'success',
  warning: 'warning',
  danger: 'danger',
} as const

const calloutToSvgPathMap = {
  note: '<path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM6.5 7.75A.75.75 0 0 1 7.25 7h1a.75.75 0 0 1 .75.75v2.75h.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5h.25v-2h-.25a.75.75 0 0 1-.75-.75ZM8 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"></path>',
  tip: '<path d="M8 1.5c-2.363 0-4 1.69-4 3.75 0 .984.424 1.625.984 2.304l.214.253c.223.264.47.556.673.848.284.411.537.896.621 1.49a.75.75 0 0 1-1.484.211c-.04-.282-.163-.547-.37-.847a8.456 8.456 0 0 0-.542-.68c-.084-.1-.173-.205-.268-.32C3.201 7.75 2.5 6.766 2.5 5.25 2.5 2.31 4.863 0 8 0s5.5 2.31 5.5 5.25c0 1.516-.701 2.5-1.328 3.259-.095.115-.184.22-.268.319-.207.245-.383.453-.541.681-.208.3-.33.565-.37.847a.751.751 0 0 1-1.485-.212c.084-.593.337-1.078.621-1.489.203-.292.45-.584.673-.848.075-.088.147-.173.213-.253.561-.679.985-1.32.985-2.304 0-2.06-1.637-3.75-4-3.75ZM5.75 12h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1 0-1.5ZM6 15.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1-.75-.75Z"></path>',
  warning:
    '<path d="M6.457 1.047c.659-1.234 2.427-1.234 3.086 0l6.082 11.378A1.75 1.75 0 0 1 14.082 15H1.918a1.75 1.75 0 0 1-1.543-2.575Zm1.763.707a.25.25 0 0 0-.44 0L1.698 13.132a.25.25 0 0 0 .22.368h12.164a.25.25 0 0 0 .22-.368Zm.53 3.996v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"></path>',
  danger:
    '<path d="M4.47.22A.749.749 0 0 1 5 0h6c.199 0 .389.079.53.22l4.25 4.25c.141.14.22.331.22.53v6a.749.749 0 0 1-.22.53l-4.25 4.25A.749.749 0 0 1 11 16H5a.749.749 0 0 1-.53-.22L.22 11.53A.749.749 0 0 1 0 11V5c0-.199.079-.389.22-.53Zm.84 1.28L1.5 5.31v5.38l3.81 3.81h5.38l3.81-3.81V5.31L10.69 1.5ZM8 4a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 8 4Zm0 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"></path>',
  todo: '<path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm1.5 0a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Zm10.28-1.72-4.5 4.5a.75.75 0 0 1-1.06 0l-2-2a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018l1.47 1.47 3.97-3.97a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042Z"></path>',
} as const

const renderCalloutOpen: RendererRule = (tokens, idx) => {
  const token = tokens[idx]
  const info = token.info.trim().toLowerCase()
  const className =
    calloutToClassMap[info as keyof typeof calloutToClassMap] ?? 'info'
  const svgPath =
    calloutToSvgPathMap[info as keyof typeof calloutToSvgPathMap] ??
    calloutToSvgPathMap.note

  return (
    `<div class="callout callout-${className}" data-label="${info}">` +
    `<span class="callout-icon"><svg class="octicon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" fill="currentColor">${svgPath}</svg></span>`
  )
}

const renderCalloutClose: RendererRule = () => '</div>'

const calloutRule: BlockRule = (state, startLine, endLine, silent) => {
  let adjustTab = false
  let ch = 0
  let initial = 0
  let lastLineEmpty = false
  let nextLine = startLine
  let offset = 0
  let oldIndent = state.blkIndent
  let oldParentType = state.parentType
  let spaceAfterMarker = false
  let terminate = false
  let isOutdented = false
  const oldLineMax = state.lineMax
  const oldBMarks: number[] = []
  const oldBSCount: number[] = []
  const oldSCount: number[] = []
  const oldTShift: number[] = []
  const terminatorRules = state.md.block.ruler.getRules('blockquote')
  let hasCallout = false
  let calloutMarkerLength = 0

  let pos = state.bMarks[startLine] + state.tShift[startLine]
  let max = state.eMarks[startLine]

  if (state.sCount[startLine] - state.blkIndent >= 4) {
    return false
  }

  if (state.src.charCodeAt(pos) !== 0x3e) {
    return false
  }

  pos += 1

  if (
    state.src.charCodeAt(pos) === 0x20 &&
    state.src.charCodeAt(pos + 1) === 0x5b &&
    state.src.charCodeAt(pos + 2) === 0x21
  ) {
    const startPos = pos + 3
    pos = startPos

    while (pos < max && state.src.charCodeAt(pos) !== 0x5d) {
      pos += 1
    }

    if (state.src.charCodeAt(pos) === 0x5d) {
      hasCallout = true
      calloutMarkerLength = pos - startPos

      if (!silent) {
        const token = state.push('callout_open', 'callout', 1)
        token.markup = '> [!'
        token.info = state.src.slice(startPos, pos).trim().toLowerCase()
      }
    }
  }

  if (silent) {
    return true
  }

  state.parentType = 'blockquote'

  for (nextLine = startLine; nextLine < endLine; nextLine += 1) {
    isOutdented = state.sCount[nextLine] < state.blkIndent
    pos = state.bMarks[nextLine] + state.tShift[nextLine]
    max = state.eMarks[nextLine]

    if (pos >= max) {
      break
    }

    if (state.src.charCodeAt(pos) === 0x3e && !isOutdented) {
      pos += 1
      initial = state.sCount[nextLine] + 1

      if (state.src.charCodeAt(pos) === 0x20) {
        pos += 1
        initial += 1
        adjustTab = false
        spaceAfterMarker = true
      } else if (state.src.charCodeAt(pos) === 0x09) {
        spaceAfterMarker = true

        if ((state.bsCount[nextLine] + initial) % 4 === 3) {
          pos += 1
          initial += 1
          adjustTab = false
        } else {
          adjustTab = true
        }
      } else {
        spaceAfterMarker = false
      }

      offset = initial
      oldBMarks.push(state.bMarks[nextLine])
      state.bMarks[nextLine] = pos

      while (pos < max) {
        ch = state.src.charCodeAt(pos)

        if (!state.md.utils.isSpace(ch)) {
          break
        }

        if (ch === 0x09) {
          offset +=
            4 - ((offset + state.bsCount[nextLine] + (adjustTab ? 1 : 0)) % 4)
        } else {
          offset += 1
        }

        pos += 1
      }

      lastLineEmpty = pos >= max

      oldBSCount.push(state.bsCount[nextLine])
      state.bsCount[nextLine] =
        state.sCount[nextLine] + 1 + (spaceAfterMarker ? 1 : 0)

      oldSCount.push(state.sCount[nextLine])
      state.sCount[nextLine] = offset - initial

      oldTShift.push(state.tShift[nextLine])
      state.tShift[nextLine] = pos - state.bMarks[nextLine]
      continue
    }

    if (lastLineEmpty) {
      break
    }

    terminate = false

    for (const rule of terminatorRules) {
      if (rule(state, nextLine, endLine, true)) {
        terminate = true
        break
      }
    }

    if (terminate) {
      state.lineMax = nextLine

      if (state.blkIndent !== 0) {
        oldBMarks.push(state.bMarks[nextLine])
        oldBSCount.push(state.bsCount[nextLine])
        oldTShift.push(state.tShift[nextLine])
        oldSCount.push(state.sCount[nextLine])
        state.sCount[nextLine] -= state.blkIndent
      }

      break
    }

    oldBMarks.push(state.bMarks[nextLine])
    oldBSCount.push(state.bsCount[nextLine])
    oldTShift.push(state.tShift[nextLine])
    oldSCount.push(state.sCount[nextLine])
    state.sCount[nextLine] = -1
  }

  oldIndent = state.blkIndent
  state.blkIndent = 0

  const lines: [number, number] = [startLine, 0]
  let token = state.push('blockquote_open', 'blockquote', 1)
  token.markup = '>'
  token.map = lines

  if (hasCallout) {
    state.bMarks[startLine] += calloutMarkerLength + 3
  }

  state.md.block.tokenize(state, startLine, nextLine)

  token = state.push('blockquote_close', 'blockquote', -1)
  token.markup = '>'

  if (hasCallout) {
    token = state.push('callout_close', 'callout', -1)
    token.markup = ']'
  }

  state.lineMax = oldLineMax
  state.parentType = oldParentType
  lines[1] = state.line

  for (let index = 0; index < oldTShift.length; index += 1) {
    state.bMarks[index + startLine] = oldBMarks[index]
    state.tShift[index + startLine] = oldTShift[index]
    state.sCount[index + startLine] = oldSCount[index]
    state.bsCount[index + startLine] = oldBSCount[index]
  }

  state.blkIndent = oldIndent

  return true
}

export default function calloutPlugin(md: MarkdownInstance): void {
  md.block.ruler.at('blockquote', calloutRule)
  md.renderer.rules.callout_open = renderCalloutOpen
  md.renderer.rules.callout_close = renderCalloutClose
}
