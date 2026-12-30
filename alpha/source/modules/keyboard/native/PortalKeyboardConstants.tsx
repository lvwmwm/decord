// Module ID: 13586
// Function ID: 13587
// Name: PortalKeyboardConstants
// Dependencies: [7162, 2]

// Module 13586 (PortalKeyboardConstants)
import BottomSheetModal from "BottomSheetModal" /* 7162 */;
import size from "module_2" /* 2 */;

const keyboardAnimationConfigs = BottomSheetModal.getKeyboardAnimationConfigs("keyboard", 250);
const result = size.fileFinishedImporting("modules/keyboard/native/PortalKeyboardConstants.tsx");

export const KEYBOARD_ANIMATION_DURATION = 250;
export const KEYBOARD_ANIMATION_CONFIG = keyboardAnimationConfigs;
