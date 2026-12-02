// Module ID: 19702
// Function ID: 19703
// Name: getTimeZone
// Dependencies: [5058, 2]
// Exports: default

// Module 19702 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5058 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
