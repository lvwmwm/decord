// Module ID: 9241
// Function ID: 9242
// Name: ShareConstants
// Dependencies: [9227, 2]
// Exports: isAllowedType

// Module 9241 (ShareConstants)
import _mod9227 from "module_9227" /* 9227 */;
import size from "module_2" /* 2 */;

const items = [_mod9227.AutocompleterResultTypes.USER, _mod9227.AutocompleterResultTypes.TEXT_CHANNEL, _mod9227.AutocompleterResultTypes.VOICE_CHANNEL, _mod9227.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
