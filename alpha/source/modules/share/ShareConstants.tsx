// Module ID: 9040
// Function ID: 9041
// Name: ShareConstants
// Dependencies: [9026, 2]
// Exports: isAllowedType

// Module 9040 (ShareConstants)
import _mod9026 from "module_9026" /* 9026 */;
import size from "module_2" /* 2 */;

const items = [_mod9026.AutocompleterResultTypes.USER, _mod9026.AutocompleterResultTypes.TEXT_CHANNEL, _mod9026.AutocompleterResultTypes.VOICE_CHANNEL, _mod9026.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
