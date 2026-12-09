// Module ID: 5539
// Function ID: 5540
// Name: getMediaPerformanceClass
// Dependencies: [5161, 2]
// Exports: default

// Module 5539 (getMediaPerformanceClass)
import DeviceUtils from "DeviceUtils" /* 5161 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getMediaPerformanceClass.android.tsx");

export default function getMediaPerformanceClass() {
  const obj = DeviceUtils;
  return obj.getDeviceMediaPerformanceClass();
};
