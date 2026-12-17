// Module ID: 9133
// Function ID: 9134
// Name: ShareConstants
// Dependencies: [9119, 2]
// Exports: isAllowedType

// Module 9133 (ShareConstants)
import _mod9119 from "module_9119" /* 9119 */;
import size from "module_2" /* 2 */;

const items = [_mod9119.AutocompleterResultTypes.USER, _mod9119.AutocompleterResultTypes.TEXT_CHANNEL, _mod9119.AutocompleterResultTypes.VOICE_CHANNEL, _mod9119.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
