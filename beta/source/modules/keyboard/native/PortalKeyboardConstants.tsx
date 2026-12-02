// Module ID: 13066
// Function ID: 13067
// Name: PortalKeyboardConstants
// Dependencies: [5333, 2]

// Module 13066 (PortalKeyboardConstants)
import BottomSheetModal from "BottomSheetModal" /* 5333 */;
import size from "module_2" /* 2 */;

const keyboardAnimationConfigs = BottomSheetModal.getKeyboardAnimationConfigs("keyboard", 250);
const result = size.fileFinishedImporting("modules/keyboard/native/PortalKeyboardConstants.tsx");

export const KEYBOARD_ANIMATION_DURATION = 250;
export const KEYBOARD_ANIMATION_CONFIG = keyboardAnimationConfigs;
