// Module ID: 7221
// Function ID: 7222
// Dependencies: [7219]
// Exports: getInvertedTransformStyle

// Module 7221
import PlatformConfig2 from "PlatformConfig" /* 7219 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
