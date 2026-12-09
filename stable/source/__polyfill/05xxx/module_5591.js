// Module ID: 5591
// Function ID: 5592
// Dependencies: [5589]
// Exports: getInvertedTransformStyle

// Module 5591
import PlatformConfig2 from "PlatformConfig" /* 5589 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
