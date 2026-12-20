// Module ID: 20299
// Function ID: 20300
// Name: getTimeZone
// Dependencies: [5201, 2]
// Exports: default

// Module 20299 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5201 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
