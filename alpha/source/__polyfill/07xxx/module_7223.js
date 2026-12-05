// Module ID: 7223
// Function ID: 7224
// Dependencies: [7221]
// Exports: getInvertedTransformStyle

// Module 7223
import PlatformConfig2 from "PlatformConfig" /* 7221 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
