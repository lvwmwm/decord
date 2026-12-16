// Module ID: 9837
// Function ID: 9838
// Name: getDeviceMetadata
// Dependencies: [9838, 2]
// Exports: default

// Module 9837 (getDeviceMetadata)
import TTIAnalyticsUtils from "TTIAnalyticsUtils" /* 9838 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getDeviceMetadata.native.tsx");

export default function getDeviceMetadata() {
  const obj = TTIAnalyticsUtils;
  return obj.getDeviceMetadata();
};
