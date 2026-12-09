// Module ID: 13067
// Function ID: 13068
// Name: PortalKeyboardConstants
// Dependencies: [5333, 2]

// Module 13067 (PortalKeyboardConstants)
import BottomSheetModal from "BottomSheetModal" /* 5333 */;
import size from "module_2" /* 2 */;

const keyboardAnimationConfigs = BottomSheetModal.getKeyboardAnimationConfigs("keyboard", 250);
const result = size.fileFinishedImporting("modules/keyboard/native/PortalKeyboardConstants.tsx");

export const KEYBOARD_ANIMATION_DURATION = 250;
export const KEYBOARD_ANIMATION_CONFIG = keyboardAnimationConfigs;
