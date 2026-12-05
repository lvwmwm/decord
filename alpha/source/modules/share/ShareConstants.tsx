// Module ID: 8968
// Function ID: 8969
// Name: ShareConstants
// Dependencies: [8954, 2]
// Exports: isAllowedType

// Module 8968 (ShareConstants)
import _mod8954 from "module_8954" /* 8954 */;
import size from "module_2" /* 2 */;

const items = [_mod8954.AutocompleterResultTypes.USER, _mod8954.AutocompleterResultTypes.TEXT_CHANNEL, _mod8954.AutocompleterResultTypes.VOICE_CHANNEL, _mod8954.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
