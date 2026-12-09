// Module ID: 8993
// Function ID: 8994
// Name: ShareConstants
// Dependencies: [8979, 2]
// Exports: isAllowedType

// Module 8993 (ShareConstants)
import _mod8979 from "module_8979" /* 8979 */;
import size from "module_2" /* 2 */;

const items = [_mod8979.AutocompleterResultTypes.USER, _mod8979.AutocompleterResultTypes.TEXT_CHANNEL, _mod8979.AutocompleterResultTypes.VOICE_CHANNEL, _mod8979.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
