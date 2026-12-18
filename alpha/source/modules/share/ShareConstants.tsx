// Module ID: 9149
// Function ID: 9150
// Name: ShareConstants
// Dependencies: [9135, 2]
// Exports: isAllowedType

// Module 9149 (ShareConstants)
import _mod9135 from "module_9135" /* 9135 */;
import size from "module_2" /* 2 */;

const items = [_mod9135.AutocompleterResultTypes.USER, _mod9135.AutocompleterResultTypes.TEXT_CHANNEL, _mod9135.AutocompleterResultTypes.VOICE_CHANNEL, _mod9135.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
