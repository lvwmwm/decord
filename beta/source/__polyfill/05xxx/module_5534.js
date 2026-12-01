// Module ID: 5534
// Function ID: 5535
// Dependencies: [5532]
// Exports: getInvertedTransformStyle

// Module 5534
import PlatformConfig2 from "PlatformConfig" /* 5532 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
