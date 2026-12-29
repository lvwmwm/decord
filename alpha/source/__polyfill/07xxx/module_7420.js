// Module ID: 7420
// Function ID: 7421
// Dependencies: [7418]
// Exports: getInvertedTransformStyle

// Module 7420
import PlatformConfig2 from "PlatformConfig" /* 7418 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
