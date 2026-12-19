// Module ID: 5629
// Function ID: 5630
// Name: getMediaPerformanceClass
// Dependencies: [5256, 2]
// Exports: default

// Module 5629 (getMediaPerformanceClass)
import DeviceUtils from "DeviceUtils" /* 5256 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getMediaPerformanceClass.android.tsx");

export default function getMediaPerformanceClass() {
  const obj = DeviceUtils;
  return obj.getDeviceMediaPerformanceClass();
};
