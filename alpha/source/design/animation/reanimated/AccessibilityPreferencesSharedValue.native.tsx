// Module ID: 5738
// Function ID: 5739
// Name: reanimated/AccessibilityPreferencesSharedValue
// Dependencies: [1659, 2]

// Module 5738 (reanimated/AccessibilityPreferencesSharedValue)
import module_1659 from "module_1659" /* 1659 */;
import size from "module_2" /* 2 */;

const mutable = module_1659.makeMutable({ reduceMotion: false, prefersCrossfades: false, screenReaderEnabled: false });
const result = size.fileFinishedImporting("design/animation/reanimated/AccessibilityPreferencesSharedValue.native.tsx");

export const accessibilityPreferencesSharedValue = mutable;
