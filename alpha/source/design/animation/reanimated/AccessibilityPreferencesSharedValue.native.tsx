// Module ID: 5720
// Function ID: 5721
// Name: reanimated/AccessibilityPreferencesSharedValue
// Dependencies: [1658, 2]

// Module 5720 (reanimated/AccessibilityPreferencesSharedValue)
import module_1658 from "module_1658" /* 1658 */;
import size from "module_2" /* 2 */;

const mutable = module_1658.makeMutable({ reduceMotion: false, prefersCrossfades: false, screenReaderEnabled: false });
const result = size.fileFinishedImporting("design/animation/reanimated/AccessibilityPreferencesSharedValue.native.tsx");

export const accessibilityPreferencesSharedValue = mutable;
