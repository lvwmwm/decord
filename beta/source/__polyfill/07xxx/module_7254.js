// Module ID: 7254
// Function ID: 7255
// Dependencies: [7252]
// Exports: getInvertedTransformStyle

// Module 7254
import PlatformConfig2 from "PlatformConfig" /* 7252 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
