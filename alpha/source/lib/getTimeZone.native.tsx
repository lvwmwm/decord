// Module ID: 20201
// Function ID: 20202
// Name: getTimeZone
// Dependencies: [5195, 2]
// Exports: default

// Module 20201 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5195 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
