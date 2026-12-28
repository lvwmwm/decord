// Module ID: 9955
// Function ID: 9956
// Name: getDeviceMetadata
// Dependencies: [9956, 2]
// Exports: default

// Module 9955 (getDeviceMetadata)
import TTIAnalyticsUtils from "TTIAnalyticsUtils" /* 9956 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getDeviceMetadata.native.tsx");

export default function getDeviceMetadata() {
  const obj = TTIAnalyticsUtils;
  return obj.getDeviceMetadata();
};
