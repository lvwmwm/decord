// Module ID: 9239
// Function ID: 9240
// Name: ShareConstants
// Dependencies: [9225, 2]
// Exports: isAllowedType

// Module 9239 (ShareConstants)
import _mod9225 from "module_9225" /* 9225 */;
import size from "module_2" /* 2 */;

const items = [_mod9225.AutocompleterResultTypes.USER, _mod9225.AutocompleterResultTypes.TEXT_CHANNEL, _mod9225.AutocompleterResultTypes.VOICE_CHANNEL, _mod9225.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
