// Module ID: 5657
// Function ID: 5658
// Name: getMediaPerformanceClass
// Dependencies: [5284, 2]
// Exports: default

// Module 5657 (getMediaPerformanceClass)
import DeviceUtils from "DeviceUtils" /* 5284 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getMediaPerformanceClass.android.tsx");

export default function getMediaPerformanceClass() {
  const obj = DeviceUtils;
  return obj.getDeviceMediaPerformanceClass();
};
