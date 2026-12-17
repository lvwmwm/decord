// Module ID: 20459
// Function ID: 20460
// Name: getTimeZone
// Dependencies: [5272, 2]
// Exports: default

// Module 20459 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5272 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
