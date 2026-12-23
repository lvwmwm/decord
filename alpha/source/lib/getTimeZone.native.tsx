// Module ID: 20627
// Function ID: 20628
// Name: getTimeZone
// Dependencies: [5353, 2]
// Exports: default

// Module 20627 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5353 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
