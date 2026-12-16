// Module ID: 7199
// Function ID: 7200
// Dependencies: [7197]
// Exports: getInvertedTransformStyle

// Module 7199
import PlatformConfig2 from "PlatformConfig" /* 7197 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
