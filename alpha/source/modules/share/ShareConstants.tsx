// Module ID: 8996
// Function ID: 8997
// Name: ShareConstants
// Dependencies: [8982, 2]
// Exports: isAllowedType

// Module 8996 (ShareConstants)
import _mod8982 from "module_8982" /* 8982 */;
import size from "module_2" /* 2 */;

const items = [_mod8982.AutocompleterResultTypes.USER, _mod8982.AutocompleterResultTypes.TEXT_CHANNEL, _mod8982.AutocompleterResultTypes.VOICE_CHANNEL, _mod8982.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
