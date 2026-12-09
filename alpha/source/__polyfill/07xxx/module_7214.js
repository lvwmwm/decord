// Module ID: 7214
// Function ID: 7215
// Dependencies: [7212]
// Exports: getInvertedTransformStyle

// Module 7214
import PlatformConfig2 from "PlatformConfig" /* 7212 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
