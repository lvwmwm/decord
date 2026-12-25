// Module ID: 20646
// Function ID: 20647
// Name: getTimeZone
// Dependencies: [5355, 2]
// Exports: default

// Module 20646 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5355 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
