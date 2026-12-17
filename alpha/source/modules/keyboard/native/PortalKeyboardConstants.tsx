// Module ID: 13223
// Function ID: 13224
// Name: PortalKeyboardConstants
// Dependencies: [7081, 2]

// Module 13223 (PortalKeyboardConstants)
import BottomSheetModal from "BottomSheetModal" /* 7081 */;
import size from "module_2" /* 2 */;

const keyboardAnimationConfigs = BottomSheetModal.getKeyboardAnimationConfigs("keyboard", 250);
const result = size.fileFinishedImporting("modules/keyboard/native/PortalKeyboardConstants.tsx");

export const KEYBOARD_ANIMATION_DURATION = 250;
export const KEYBOARD_ANIMATION_CONFIG = keyboardAnimationConfigs;
