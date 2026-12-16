// Module ID: 20430
// Function ID: 20431
// Name: getTimeZone
// Dependencies: [5267, 2]
// Exports: default

// Module 20430 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5267 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
