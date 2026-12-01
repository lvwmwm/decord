// Module ID: 5971
// Function ID: 5972
// Name: getMediaPerformanceClass
// Dependencies: [5001, 2]
// Exports: default

// Module 5971 (getMediaPerformanceClass)
import DeviceUtils from "DeviceUtils" /* 5001 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getMediaPerformanceClass.android.tsx");

export default function getMediaPerformanceClass() {
  const obj = DeviceUtils;
  return obj.getDeviceMediaPerformanceClass();
};
