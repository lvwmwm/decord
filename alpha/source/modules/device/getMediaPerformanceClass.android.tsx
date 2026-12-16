// Module ID: 5646
// Function ID: 5647
// Name: getMediaPerformanceClass
// Dependencies: [5267, 2]
// Exports: default

// Module 5646 (getMediaPerformanceClass)
import DeviceUtils from "DeviceUtils" /* 5267 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getMediaPerformanceClass.android.tsx");

export default function getMediaPerformanceClass() {
  const obj = DeviceUtils;
  return obj.getDeviceMediaPerformanceClass();
};
