// Module ID: 7196
// Function ID: 7197
// Dependencies: [7194]
// Exports: getInvertedTransformStyle

// Module 7196
import PlatformConfig2 from "PlatformConfig" /* 7194 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
