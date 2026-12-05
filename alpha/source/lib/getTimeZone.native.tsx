// Module ID: 20265
// Function ID: 20266
// Name: getTimeZone
// Dependencies: [5175, 2]
// Exports: default

// Module 20265 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5175 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
