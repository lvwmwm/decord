// Module ID: 19646
// Function ID: 19647
// Name: getTimeZone
// Dependencies: [5001, 2]
// Exports: default

// Module 19646 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5001 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
