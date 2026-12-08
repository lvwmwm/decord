// Module ID: 5525
// Function ID: 5526
// Name: getMediaPerformanceClass
// Dependencies: [5146, 2]
// Exports: default

// Module 5525 (getMediaPerformanceClass)
import DeviceUtils from "DeviceUtils" /* 5146 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getMediaPerformanceClass.android.tsx");

export default function getMediaPerformanceClass() {
  const obj = DeviceUtils;
  return obj.getDeviceMediaPerformanceClass();
};
