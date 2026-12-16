// Module ID: 9123
// Function ID: 9124
// Name: ShareConstants
// Dependencies: [9109, 2]
// Exports: isAllowedType

// Module 9123 (ShareConstants)
import _mod9109 from "module_9109" /* 9109 */;
import size from "module_2" /* 2 */;

const items = [_mod9109.AutocompleterResultTypes.USER, _mod9109.AutocompleterResultTypes.TEXT_CHANNEL, _mod9109.AutocompleterResultTypes.VOICE_CHANNEL, _mod9109.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
