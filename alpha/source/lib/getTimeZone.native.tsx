// Module ID: 20097
// Function ID: 20098
// Name: getTimeZone
// Dependencies: [5146, 2]
// Exports: default

// Module 20097 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5146 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
