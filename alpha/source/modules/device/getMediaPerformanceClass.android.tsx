// Module ID: 5652
// Function ID: 5653
// Name: getMediaPerformanceClass
// Dependencies: [5272, 2]
// Exports: default

// Module 5652 (getMediaPerformanceClass)
import DeviceUtils from "DeviceUtils" /* 5272 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getMediaPerformanceClass.android.tsx");

export default function getMediaPerformanceClass() {
  const obj = DeviceUtils;
  return obj.getDeviceMediaPerformanceClass();
};
