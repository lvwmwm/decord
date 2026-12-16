// Module ID: 8971
// Function ID: 8972
// Name: ShareConstants
// Dependencies: [8957, 2]
// Exports: isAllowedType

// Module 8971 (ShareConstants)
import _mod8957 from "module_8957" /* 8957 */;
import size from "module_2" /* 2 */;

const items = [_mod8957.AutocompleterResultTypes.USER, _mod8957.AutocompleterResultTypes.TEXT_CHANNEL, _mod8957.AutocompleterResultTypes.VOICE_CHANNEL, _mod8957.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
