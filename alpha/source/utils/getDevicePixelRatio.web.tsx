// Module ID: 9585
// Function ID: 9586
// Name: getDevicePixelRatio
// Dependencies: [2]
// Exports: default

// Module 9585 (getDevicePixelRatio)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("utils/getDevicePixelRatio.web.tsx");

export default function getDevicePixelRatio() {
  let num = window.devicePixelRatio;
  if (num == null) {
    num = 1;
  }
  return num;
};
