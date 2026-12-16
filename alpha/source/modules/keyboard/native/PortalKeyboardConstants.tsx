// Module ID: 13155
// Function ID: 13156
// Name: PortalKeyboardConstants
// Dependencies: [7066, 2]

// Module 13155 (PortalKeyboardConstants)
import BottomSheetModal from "BottomSheetModal" /* 7066 */;
import size from "module_2" /* 2 */;

const keyboardAnimationConfigs = BottomSheetModal.getKeyboardAnimationConfigs("keyboard", 250);
const result = size.fileFinishedImporting("modules/keyboard/native/PortalKeyboardConstants.tsx");

export const KEYBOARD_ANIMATION_DURATION = 250;
export const KEYBOARD_ANIMATION_CONFIG = keyboardAnimationConfigs;
