// Module ID: 7417
// Function ID: 7418
// Dependencies: [7415]
// Exports: getInvertedTransformStyle

// Module 7417
import PlatformConfig2 from "PlatformConfig" /* 7415 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
