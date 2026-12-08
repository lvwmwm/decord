// Module ID: 8977
// Function ID: 8978
// Name: ShareConstants
// Dependencies: [8963, 2]
// Exports: isAllowedType

// Module 8977 (ShareConstants)
import _mod8963 from "module_8963" /* 8963 */;
import size from "module_2" /* 2 */;

const items = [_mod8963.AutocompleterResultTypes.USER, _mod8963.AutocompleterResultTypes.TEXT_CHANNEL, _mod8963.AutocompleterResultTypes.VOICE_CHANNEL, _mod8963.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
