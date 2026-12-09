// Module ID: 8969
// Function ID: 8970
// Name: ShareConstants
// Dependencies: [8955, 2]
// Exports: isAllowedType

// Module 8969 (ShareConstants)
import _mod8955 from "module_8955" /* 8955 */;
import size from "module_2" /* 2 */;

const items = [_mod8955.AutocompleterResultTypes.USER, _mod8955.AutocompleterResultTypes.TEXT_CHANNEL, _mod8955.AutocompleterResultTypes.VOICE_CHANNEL, _mod8955.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
