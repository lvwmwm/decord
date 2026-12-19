// Module ID: 7321
// Function ID: 7322
// Dependencies: [7319]
// Exports: getInvertedTransformStyle

// Module 7321
import PlatformConfig2 from "PlatformConfig" /* 7319 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
