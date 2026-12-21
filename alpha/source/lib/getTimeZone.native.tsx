// Module ID: 20508
// Function ID: 20509
// Name: getTimeZone
// Dependencies: [5256, 2]
// Exports: default

// Module 20508 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5256 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
