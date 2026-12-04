// Module ID: 5554
// Function ID: 5555
// Name: getMediaPerformanceClass
// Dependencies: [5175, 2]
// Exports: default

// Module 5554 (getMediaPerformanceClass)
import DeviceUtils from "DeviceUtils" /* 5175 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getMediaPerformanceClass.android.tsx");

export default function getMediaPerformanceClass() {
  const obj = DeviceUtils;
  return obj.getDeviceMediaPerformanceClass();
};
