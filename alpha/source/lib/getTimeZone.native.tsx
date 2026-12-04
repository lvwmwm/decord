// Module ID: 20258
// Function ID: 20259
// Name: getTimeZone
// Dependencies: [5175, 2]
// Exports: default

// Module 20258 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5175 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
