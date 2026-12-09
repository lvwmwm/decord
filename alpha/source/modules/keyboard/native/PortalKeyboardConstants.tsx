// Module ID: 12946
// Function ID: 12947
// Name: PortalKeyboardConstants
// Dependencies: [6956, 2]

// Module 12946 (PortalKeyboardConstants)
import BottomSheetModal from "BottomSheetModal" /* 6956 */;
import size from "module_2" /* 2 */;

const keyboardAnimationConfigs = BottomSheetModal.getKeyboardAnimationConfigs("keyboard", 250);
const result = size.fileFinishedImporting("modules/keyboard/native/PortalKeyboardConstants.tsx");

export const KEYBOARD_ANIMATION_DURATION = 250;
export const KEYBOARD_ANIMATION_CONFIG = keyboardAnimationConfigs;
