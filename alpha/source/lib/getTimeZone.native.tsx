// Module ID: 20279
// Function ID: 20280
// Name: getTimeZone
// Dependencies: [5201, 2]
// Exports: default

// Module 20279 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5201 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
