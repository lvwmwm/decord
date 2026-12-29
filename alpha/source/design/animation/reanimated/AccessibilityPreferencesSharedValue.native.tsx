// Module ID: 5939
// Function ID: 5940
// Name: reanimated/AccessibilityPreferencesSharedValue
// Dependencies: [1662, 2]

// Module 5939 (reanimated/AccessibilityPreferencesSharedValue)
import module_1662 from "module_1662" /* 1662 */;
import size from "module_2" /* 2 */;

const mutable = module_1662.makeMutable({ reduceMotion: false, prefersCrossfades: false, screenReaderEnabled: false });
const result = size.fileFinishedImporting("design/animation/reanimated/AccessibilityPreferencesSharedValue.native.tsx");

export const accessibilityPreferencesSharedValue = mutable;
