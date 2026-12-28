// Module ID: 13499
// Function ID: 13500
// Name: PortalKeyboardConstants
// Dependencies: [7161, 2]

// Module 13499 (PortalKeyboardConstants)
import BottomSheetModal from "BottomSheetModal" /* 7161 */;
import size from "module_2" /* 2 */;

const keyboardAnimationConfigs = BottomSheetModal.getKeyboardAnimationConfigs("keyboard", 250);
const result = size.fileFinishedImporting("modules/keyboard/native/PortalKeyboardConstants.tsx");

export const KEYBOARD_ANIMATION_DURATION = 250;
export const KEYBOARD_ANIMATION_CONFIG = keyboardAnimationConfigs;
