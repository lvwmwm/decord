// Module ID: 5726
// Function ID: 5727
// Name: getMediaPerformanceClass
// Dependencies: [5353, 2]
// Exports: default

// Module 5726 (getMediaPerformanceClass)
import DeviceUtils from "DeviceUtils" /* 5353 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getMediaPerformanceClass.android.tsx");

export default function getMediaPerformanceClass() {
  const obj = DeviceUtils;
  return obj.getDeviceMediaPerformanceClass();
};
