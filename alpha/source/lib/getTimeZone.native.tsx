// Module ID: 20645
// Function ID: 20646
// Name: getTimeZone
// Dependencies: [5355, 2]
// Exports: default

// Module 20645 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5355 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
