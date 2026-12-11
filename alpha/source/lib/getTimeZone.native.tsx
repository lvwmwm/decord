// Module ID: 20232
// Function ID: 20233
// Name: getTimeZone
// Dependencies: [5199, 2]
// Exports: default

// Module 20232 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5199 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
