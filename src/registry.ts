import { TIKORA_ICON_LIBRARY, type TikoraIconName } from './TikoraIcon3D'
const names = new Set<string>(TIKORA_ICON_LIBRARY.map(icon => icon.name))
export function isTikoraIconName(name: string): name is TikoraIconName { return names.has(name) }
export function getTikoraIconMetadata(name: string) { return TIKORA_ICON_LIBRARY.find(icon => icon.name === name) }
