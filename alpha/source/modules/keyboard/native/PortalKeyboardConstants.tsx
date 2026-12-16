// Module ID: 13157
// Function ID: 13158
// Name: PortalKeyboardConstants
// Dependencies: [7066, 2]

// Module 13157 (PortalKeyboardConstants)
import BottomSheetModal from "BottomSheetModal" /* 7066 */;
import size from "module_2" /* 2 */;

const keyboardAnimationConfigs = BottomSheetModal.getKeyboardAnimationConfigs("keyboard", 250);
const result = size.fileFinishedImporting("modules/keyboard/native/PortalKeyboardConstants.tsx");

export const KEYBOARD_ANIMATION_DURATION = 250;
export const KEYBOARD_ANIMATION_CONFIG = keyboardAnimationConfigs;
