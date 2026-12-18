// Module ID: 20543
// Function ID: 20544
// Name: getTimeZone
// Dependencies: [5284, 2]
// Exports: default

// Module 20543 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5284 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
