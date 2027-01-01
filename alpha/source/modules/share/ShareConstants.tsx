// Module ID: 9241
// Function ID: 9242
// Name: ShareConstants
// Dependencies: [9226, 2]
// Exports: isAllowedType

// Module 9241 (ShareConstants)
import _mod9226 from "module_9226" /* 9226 */;
import size from "module_2" /* 2 */;

const items = [_mod9226.AutocompleterResultTypes.USER, _mod9226.AutocompleterResultTypes.TEXT_CHANNEL, _mod9226.AutocompleterResultTypes.VOICE_CHANNEL, _mod9226.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
