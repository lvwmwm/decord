// Module ID: 20630
// Function ID: 20631
// Name: getTimeZone
// Dependencies: [5355, 2]
// Exports: default

// Module 20630 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5355 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
