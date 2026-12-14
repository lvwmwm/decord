// Module ID: 20300
// Function ID: 20301
// Name: getTimeZone
// Dependencies: [5201, 2]
// Exports: default

// Module 20300 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5201 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
