import type { VirtualDomNode } from '../VirtualDomNode/VirtualDomNode.ts'
import type { VisibleKeyBinding } from '../VisibleKeyBinding/VisibleKeyBinding.ts'
import * as AddHighlights from '../AddHighlights/AddHighlights.ts'

export const getKeyBindingsTableCellCommandDom = (keyBinding: Pick<VisibleKeyBinding, 'command' | 'commandMatches'>): readonly VirtualDomNode[] => {
  const { command, commandMatches } = keyBinding
  const commandHighlights = commandMatches.slice(1)
  return AddHighlights.addHighlights(commandHighlights, command)
}
