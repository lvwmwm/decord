// Module ID: 9045
// Function ID: 9046
// Name: ShareConstants
// Dependencies: [9031, 2]
// Exports: isAllowedType

// Module 9045 (ShareConstants)
import _mod9031 from "module_9031" /* 9031 */;
import size from "module_2" /* 2 */;

const items = [_mod9031.AutocompleterResultTypes.USER, _mod9031.AutocompleterResultTypes.TEXT_CHANNEL, _mod9031.AutocompleterResultTypes.VOICE_CHANNEL, _mod9031.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
