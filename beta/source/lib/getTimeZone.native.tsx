// Module ID: 20073
// Function ID: 20074
// Name: getTimeZone
// Dependencies: [5143, 2]
// Exports: default

// Module 20073 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5143 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
