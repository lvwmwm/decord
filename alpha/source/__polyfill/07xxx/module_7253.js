// Module ID: 7253
// Function ID: 7254
// Dependencies: [7251]
// Exports: getInvertedTransformStyle

// Module 7253
import PlatformConfig2 from "PlatformConfig" /* 7251 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
