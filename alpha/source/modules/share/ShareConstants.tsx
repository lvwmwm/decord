// Module ID: 9237
// Function ID: 9238
// Name: ShareConstants
// Dependencies: [9223, 2]
// Exports: isAllowedType

// Module 9237 (ShareConstants)
import _mod9223 from "module_9223" /* 9223 */;
import size from "module_2" /* 2 */;

const items = [_mod9223.AutocompleterResultTypes.USER, _mod9223.AutocompleterResultTypes.TEXT_CHANNEL, _mod9223.AutocompleterResultTypes.VOICE_CHANNEL, _mod9223.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
