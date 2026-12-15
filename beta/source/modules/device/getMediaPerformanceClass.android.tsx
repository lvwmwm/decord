// Module ID: 5577
// Function ID: 5578
// Name: getMediaPerformanceClass
// Dependencies: [5201, 2]
// Exports: default

// Module 5577 (getMediaPerformanceClass)
import DeviceUtils from "DeviceUtils" /* 5201 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getMediaPerformanceClass.android.tsx");

export default function getMediaPerformanceClass() {
  const obj = DeviceUtils;
  return obj.getDeviceMediaPerformanceClass();
};
