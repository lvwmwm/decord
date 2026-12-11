// Module ID: 7248
// Function ID: 7249
// Dependencies: [7246]
// Exports: getInvertedTransformStyle

// Module 7248
import PlatformConfig2 from "PlatformConfig" /* 7246 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
