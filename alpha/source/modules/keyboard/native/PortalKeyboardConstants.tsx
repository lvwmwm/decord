// Module ID: 13006
// Function ID: 13007
// Name: PortalKeyboardConstants
// Dependencies: [6995, 2]

// Module 13006 (PortalKeyboardConstants)
import BottomSheetModal from "BottomSheetModal" /* 6995 */;
import size from "module_2" /* 2 */;

const keyboardAnimationConfigs = BottomSheetModal.getKeyboardAnimationConfigs("keyboard", 250);
const result = size.fileFinishedImporting("modules/keyboard/native/PortalKeyboardConstants.tsx");

export const KEYBOARD_ANIMATION_DURATION = 250;
export const KEYBOARD_ANIMATION_CONFIG = keyboardAnimationConfigs;
