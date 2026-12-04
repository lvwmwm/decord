// Module ID: 8995
// Function ID: 8996
// Name: ShareConstants
// Dependencies: [8981, 2]
// Exports: isAllowedType

// Module 8995 (ShareConstants)
import _mod8981 from "module_8981" /* 8981 */;
import size from "module_2" /* 2 */;

const items = [_mod8981.AutocompleterResultTypes.USER, _mod8981.AutocompleterResultTypes.TEXT_CHANNEL, _mod8981.AutocompleterResultTypes.VOICE_CHANNEL, _mod8981.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
