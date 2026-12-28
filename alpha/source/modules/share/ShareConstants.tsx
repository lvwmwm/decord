// Module ID: 9242
// Function ID: 9243
// Name: ShareConstants
// Dependencies: [9228, 2]
// Exports: isAllowedType

// Module 9242 (ShareConstants)
import _mod9228 from "module_9228" /* 9228 */;
import size from "module_2" /* 2 */;

const items = [_mod9228.AutocompleterResultTypes.USER, _mod9228.AutocompleterResultTypes.TEXT_CHANNEL, _mod9228.AutocompleterResultTypes.VOICE_CHANNEL, _mod9228.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
