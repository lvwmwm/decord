// Module ID: 12816
// Function ID: 12817
// Name: PortalKeyboardConstants
// Dependencies: [6965, 2]

// Module 12816 (PortalKeyboardConstants)
import BottomSheetModal from "BottomSheetModal" /* 6965 */;
import size from "module_2" /* 2 */;

const keyboardAnimationConfigs = BottomSheetModal.getKeyboardAnimationConfigs("keyboard", 250);
const result = size.fileFinishedImporting("modules/keyboard/native/PortalKeyboardConstants.tsx");

export const KEYBOARD_ANIMATION_DURATION = 250;
export const KEYBOARD_ANIMATION_CONFIG = keyboardAnimationConfigs;
