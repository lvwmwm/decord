// Module ID: 5729
// Function ID: 5730
// Name: getMediaPerformanceClass
// Dependencies: [5355, 2]
// Exports: default

// Module 5729 (getMediaPerformanceClass)
import DeviceUtils from "DeviceUtils" /* 5355 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getMediaPerformanceClass.android.tsx");

export default function getMediaPerformanceClass() {
  const obj = DeviceUtils;
  return obj.getDeviceMediaPerformanceClass();
};
