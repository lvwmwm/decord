// Module ID: 7339
// Function ID: 7340
// Dependencies: [7337]
// Exports: getInvertedTransformStyle

// Module 7339
import PlatformConfig2 from "PlatformConfig" /* 7337 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
