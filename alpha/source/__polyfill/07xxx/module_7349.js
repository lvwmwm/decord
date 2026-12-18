// Module ID: 7349
// Function ID: 7350
// Dependencies: [7347]
// Exports: getInvertedTransformStyle

// Module 7349
import PlatformConfig2 from "PlatformConfig" /* 7347 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
