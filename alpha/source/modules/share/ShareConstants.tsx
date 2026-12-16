// Module ID: 9121
// Function ID: 9122
// Name: ShareConstants
// Dependencies: [9107, 2]
// Exports: isAllowedType

// Module 9121 (ShareConstants)
import _mod9107 from "module_9107" /* 9107 */;
import size from "module_2" /* 2 */;

const items = [_mod9107.AutocompleterResultTypes.USER, _mod9107.AutocompleterResultTypes.TEXT_CHANNEL, _mod9107.AutocompleterResultTypes.VOICE_CHANNEL, _mod9107.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
