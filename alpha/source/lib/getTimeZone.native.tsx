// Module ID: 20425
// Function ID: 20426
// Name: getTimeZone
// Dependencies: [5267, 2]
// Exports: default

// Module 20425 (getTimeZone)
import DeviceUtils from "DeviceUtils" /* 5267 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/getTimeZone.native.tsx");

export default function getTimeZone() {
  const obj = DeviceUtils;
  return obj.getTimeZone();
};
