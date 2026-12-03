// Module ID: 8932
// Function ID: 8933
// Name: ShareConstants
// Dependencies: [8918, 2]
// Exports: isAllowedType

// Module 8932 (ShareConstants)
import _mod8918 from "module_8918" /* 8918 */;
import size from "module_2" /* 2 */;

const items = [_mod8918.AutocompleterResultTypes.USER, _mod8918.AutocompleterResultTypes.TEXT_CHANNEL, _mod8918.AutocompleterResultTypes.VOICE_CHANNEL, _mod8918.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
