// Module ID: 7197
// Function ID: 7198
// Dependencies: [7195]
// Exports: getInvertedTransformStyle

// Module 7197
import PlatformConfig2 from "PlatformConfig" /* 7195 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
