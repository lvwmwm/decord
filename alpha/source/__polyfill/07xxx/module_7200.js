// Module ID: 7200
// Function ID: 7201
// Dependencies: [7198]
// Exports: getInvertedTransformStyle

// Module 7200
import PlatformConfig2 from "PlatformConfig" /* 7198 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
