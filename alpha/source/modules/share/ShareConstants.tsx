// Module ID: 9029
// Function ID: 9030
// Name: ShareConstants
// Dependencies: [9015, 2]
// Exports: isAllowedType

// Module 9029 (ShareConstants)
import _mod9015 from "module_9015" /* 9015 */;
import size from "module_2" /* 2 */;

const items = [_mod9015.AutocompleterResultTypes.USER, _mod9015.AutocompleterResultTypes.TEXT_CHANNEL, _mod9015.AutocompleterResultTypes.VOICE_CHANNEL, _mod9015.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
