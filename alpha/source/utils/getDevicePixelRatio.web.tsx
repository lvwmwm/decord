// Module ID: 9581
// Function ID: 9582
// Name: getDevicePixelRatio
// Dependencies: [2]
// Exports: default

// Module 9581 (getDevicePixelRatio)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("utils/getDevicePixelRatio.web.tsx");

export default function getDevicePixelRatio() {
  let num = window.devicePixelRatio;
  if (num == null) {
    num = 1;
  }
  return num;
};
