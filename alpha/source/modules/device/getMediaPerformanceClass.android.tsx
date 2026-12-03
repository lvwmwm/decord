// Module ID: 5490
// Function ID: 5491
// Name: getMediaPerformanceClass
// Dependencies: [5111, 2]
// Exports: default

// Module 5490 (getMediaPerformanceClass)
import DeviceUtils from "DeviceUtils" /* 5111 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getMediaPerformanceClass.android.tsx");

export default function getMediaPerformanceClass() {
  const obj = DeviceUtils;
  return obj.getDeviceMediaPerformanceClass();
};
