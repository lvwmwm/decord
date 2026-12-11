// Module ID: 5573
// Function ID: 5574
// Name: getMediaPerformanceClass
// Dependencies: [5195, 2]
// Exports: default

// Module 5573 (getMediaPerformanceClass)
import DeviceUtils from "DeviceUtils" /* 5195 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getMediaPerformanceClass.android.tsx");

export default function getMediaPerformanceClass() {
  const obj = DeviceUtils;
  return obj.getDeviceMediaPerformanceClass();
};
