// Module ID: 9690
// Function ID: 9691
// Name: getDeviceMetadata
// Dependencies: [9691, 2]
// Exports: default

// Module 9690 (getDeviceMetadata)
import TTIAnalyticsUtils from "TTIAnalyticsUtils" /* 9691 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getDeviceMetadata.native.tsx");

export default function getDeviceMetadata() {
  const obj = TTIAnalyticsUtils;
  return obj.getDeviceMetadata();
};
