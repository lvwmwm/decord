// Module ID: 9685
// Function ID: 9686
// Name: getDeviceMetadata
// Dependencies: [9686, 2]
// Exports: default

// Module 9685 (getDeviceMetadata)
import TTIAnalyticsUtils from "TTIAnalyticsUtils" /* 9686 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getDeviceMetadata.native.tsx");

export default function getDeviceMetadata() {
  const obj = TTIAnalyticsUtils;
  return obj.getDeviceMetadata();
};
