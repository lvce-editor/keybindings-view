import { RendererWorker } from '@lvce-editor/rpc-registry'
import { KeyCode } from '@lvce-editor/virtual-dom-worker'
import type { KeyBinding } from '../KeyBinding/KeyBinding.ts'
import type { ParsedKeyBinding } from '../ParsedKeyBinding/ParsedKeyBinding.ts'
import { keyBindingsStorageUri } from '../KeyBindingsStorageUri/KeyBindingsStorageUri.ts'
import { parseKeyBindings } from '../ParseKeyBindings/ParseKeyBindings.ts'
import { parseKeyBindingString } from '../ParseKeyBindingString/ParseKeyBindingString.ts'

const loadPersistedKeyBindings = async (): Promise<readonly unknown[] | undefined> => {
  try {
    const content = await RendererWorker.invoke('FileSystem.readFile', keyBindingsStorageUri)
    if (typeof content !== 'string') {
      return undefined
    }
    const parsed = JSON.parse(content)
    return Array.isArray(parsed) ? parsed : undefined
  } catch {
    return undefined
  }
}

type PersistedKeyBinding = Omit<KeyBinding, 'key'> & Readonly<{ key: number | string }>

const isSnapshotMarker = (keyBinding: unknown): boolean => {
  const marker = keyBinding as Readonly<{ $type?: string }> | null | undefined
  return marker?.$type === 'keybindings-snapshot'
}

const isValidKeyBinding = (value: unknown): value is PersistedKeyBinding => {
  if (!value || typeof value !== 'object') {
    return false
  }
  const keyBinding = value as Partial<PersistedKeyBinding>
  return (
    typeof keyBinding.command === 'string' &&
    keyBinding.command.length > 0 &&
    (typeof keyBinding.key === 'number' || typeof keyBinding.key === 'string')
  )
}

const sameKeyBinding = (a: ParsedKeyBinding, b: ParsedKeyBinding): boolean => {
  return a.command === b.command && a.rawKey === b.rawKey && a.when === b.when
}

export const loadKeyBindings = async (): Promise<readonly ParsedKeyBinding[]> => {
  const defaultKeyBindings = await loadDefaultKeyBindings()
  const persistedKeyBindings = await loadPersistedKeyBindings()
  if (!persistedKeyBindings) {
    return defaultKeyBindings
  }
  const hasSnapshotMarker = persistedKeyBindings.some(isSnapshotMarker)
  const hasLegacySnapshot = persistedKeyBindings.some(
    (keyBinding) => (keyBinding as Partial<PersistedKeyBinding> | null | undefined)?.source === 'System',
  )
  const persistedSource = (keyBinding: PersistedKeyBinding): string =>
    keyBinding.source || (hasSnapshotMarker || hasLegacySnapshot ? 'System' : 'User')
  const normalizedKeyBindings = persistedKeyBindings
    .filter((keyBinding): keyBinding is PersistedKeyBinding => !isSnapshotMarker(keyBinding) && isValidKeyBinding(keyBinding))
    .map((keyBinding): KeyBinding | undefined => {
      if (typeof keyBinding.key !== 'string') {
        return { ...keyBinding, key: keyBinding.key, source: persistedSource(keyBinding) }
      }
      const key = parseKeyBindingString(keyBinding.key)
      if (key === KeyCode.Unknown) {
        return undefined
      }
      return { ...keyBinding, key, source: persistedSource(keyBinding) }
    })
    .filter((keyBinding) => keyBinding !== undefined)
  const parsedPersistedKeyBindings = parseKeyBindings(normalizedKeyBindings)
  if (hasSnapshotMarker || hasLegacySnapshot) {
    return parsedPersistedKeyBindings
  }
  const mergedKeyBindings = [...defaultKeyBindings]
  for (const userKeyBinding of parsedPersistedKeyBindings) {
    if (mergedKeyBindings.every((defaultKeyBinding) => !sameKeyBinding(defaultKeyBinding, userKeyBinding))) {
      mergedKeyBindings.push(userKeyBinding)
    }
  }
  return mergedKeyBindings
}

export const loadDefaultKeyBindings = async (): Promise<readonly ParsedKeyBinding[]> => {
  const defaultKeyBindings = await RendererWorker.invoke('KeyBindingsInitial.getKeyBindings')
  return parseKeyBindings(defaultKeyBindings)
}
