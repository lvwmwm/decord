// Module ID: 20189
// Function ID: 20190
// Name: getTimeZone
// Dependencies: [5111, 2]
// Exports: default

// Module 20189 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5111 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
