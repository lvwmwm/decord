// Module ID: 7419
// Function ID: 7420
// Dependencies: [7417]
// Exports: getInvertedTransformStyle

// Module 7419
import PlatformConfig2 from "PlatformConfig" /* 7417 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
