// Module ID: 12911
// Function ID: 12912
// Name: PortalKeyboardConstants
// Dependencies: [6939, 2]

// Module 12911 (PortalKeyboardConstants)
import BottomSheetModal from "BottomSheetModal" /* 6939 */;
import size from "module_2" /* 2 */;

const keyboardAnimationConfigs = BottomSheetModal.getKeyboardAnimationConfigs("keyboard", 250);
const result = size.fileFinishedImporting("modules/keyboard/native/PortalKeyboardConstants.tsx");

export const KEYBOARD_ANIMATION_DURATION = 250;
export const KEYBOARD_ANIMATION_CONFIG = keyboardAnimationConfigs;
