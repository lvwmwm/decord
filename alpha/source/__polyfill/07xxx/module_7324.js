// Module ID: 7324
// Function ID: 7325
// Dependencies: [7322]
// Exports: getInvertedTransformStyle

// Module 7324
import PlatformConfig2 from "PlatformConfig" /* 7322 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
