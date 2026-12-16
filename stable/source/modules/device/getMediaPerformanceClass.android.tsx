// Module ID: 5524
// Function ID: 5525
// Name: getMediaPerformanceClass
// Dependencies: [5145, 2]
// Exports: default

// Module 5524 (getMediaPerformanceClass)
import DeviceUtils from "DeviceUtils" /* 5145 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getMediaPerformanceClass.android.tsx");

export default function getMediaPerformanceClass() {
  const obj = DeviceUtils;
  return obj.getDeviceMediaPerformanceClass();
};
