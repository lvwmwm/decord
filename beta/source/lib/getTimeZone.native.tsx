// Module ID: 20082
// Function ID: 20083
// Name: getTimeZone
// Dependencies: [5145, 2]
// Exports: default

// Module 20082 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5145 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
