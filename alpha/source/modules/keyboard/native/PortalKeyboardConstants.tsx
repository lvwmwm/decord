// Module ID: 13487
// Function ID: 13488
// Name: PortalKeyboardConstants
// Dependencies: [7159, 2]

// Module 13487 (PortalKeyboardConstants)
import BottomSheetModal from "BottomSheetModal" /* 7159 */;
import size from "module_2" /* 2 */;

const keyboardAnimationConfigs = BottomSheetModal.getKeyboardAnimationConfigs("keyboard", 250);
const result = size.fileFinishedImporting("modules/keyboard/native/PortalKeyboardConstants.tsx");

export const KEYBOARD_ANIMATION_DURATION = 250;
export const KEYBOARD_ANIMATION_CONFIG = keyboardAnimationConfigs;
