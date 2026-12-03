// Module ID: 12748
// Function ID: 12749
// Name: PortalKeyboardConstants
// Dependencies: [6898, 2]

// Module 12748 (PortalKeyboardConstants)
import BottomSheetModal from "BottomSheetModal" /* 6898 */;
import size from "module_2" /* 2 */;

const keyboardAnimationConfigs = BottomSheetModal.getKeyboardAnimationConfigs("keyboard", 250);
const result = size.fileFinishedImporting("modules/keyboard/native/PortalKeyboardConstants.tsx");

export const KEYBOARD_ANIMATION_DURATION = 250;
export const KEYBOARD_ANIMATION_CONFIG = keyboardAnimationConfigs;
