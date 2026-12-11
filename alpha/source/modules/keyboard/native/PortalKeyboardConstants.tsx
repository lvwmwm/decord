// Module ID: 12989
// Function ID: 12990
// Name: PortalKeyboardConstants
// Dependencies: [6990, 2]

// Module 12989 (PortalKeyboardConstants)
import BottomSheetModal from "BottomSheetModal" /* 6990 */;
import size from "module_2" /* 2 */;

const keyboardAnimationConfigs = BottomSheetModal.getKeyboardAnimationConfigs("keyboard", 250);
const result = size.fileFinishedImporting("modules/keyboard/native/PortalKeyboardConstants.tsx");

export const KEYBOARD_ANIMATION_DURATION = 250;
export const KEYBOARD_ANIMATION_CONFIG = keyboardAnimationConfigs;
