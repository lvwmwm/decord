// Module ID: 9741
// Function ID: 9742
// Name: getDeviceMetadata
// Dependencies: [9742, 2]
// Exports: default

// Module 9741 (getDeviceMetadata)
import TTIAnalyticsUtils from "TTIAnalyticsUtils" /* 9742 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getDeviceMetadata.native.tsx");

export default function getDeviceMetadata() {
  const obj = TTIAnalyticsUtils;
  return obj.getDeviceMetadata();
};
