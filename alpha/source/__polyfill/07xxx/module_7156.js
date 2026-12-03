// Module ID: 7156
// Function ID: 7157
// Dependencies: [7154]
// Exports: getInvertedTransformStyle

// Module 7156
import PlatformConfig2 from "PlatformConfig" /* 7154 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
