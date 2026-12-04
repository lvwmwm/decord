// Module ID: 12815
// Function ID: 12816
// Name: PortalKeyboardConstants
// Dependencies: [6963, 2]

// Module 12815 (PortalKeyboardConstants)
import BottomSheetModal from "BottomSheetModal" /* 6963 */;
import size from "module_2" /* 2 */;

const keyboardAnimationConfigs = BottomSheetModal.getKeyboardAnimationConfigs("keyboard", 250);
const result = size.fileFinishedImporting("modules/keyboard/native/PortalKeyboardConstants.tsx");

export const KEYBOARD_ANIMATION_DURATION = 250;
export const KEYBOARD_ANIMATION_CONFIG = keyboardAnimationConfigs;
