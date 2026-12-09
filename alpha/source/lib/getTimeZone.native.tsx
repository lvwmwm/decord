// Module ID: 20153
// Function ID: 20154
// Name: getTimeZone
// Dependencies: [5161, 2]
// Exports: default

// Module 20153 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5161 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
