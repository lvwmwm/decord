// Module ID: 9019
// Function ID: 9020
// Name: ShareConstants
// Dependencies: [9005, 2]
// Exports: isAllowedType

// Module 9019 (ShareConstants)
import _mod9005 from "module_9005" /* 9005 */;
import size from "module_2" /* 2 */;

const items = [_mod9005.AutocompleterResultTypes.USER, _mod9005.AutocompleterResultTypes.TEXT_CHANNEL, _mod9005.AutocompleterResultTypes.VOICE_CHANNEL, _mod9005.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
