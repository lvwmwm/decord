// Module ID: 1381
// Function ID: 1382
// Name: react-native
// Dependencies: [1360, 2]
// Exports: getBuildNumberLabel, getConstants

// Module 1381 (react-native)
import react_nativeDefault from "react-native" /* 1360 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("utils/native/ClientInfoUtils.tsx");

export function getConstants() {
  const obj = react_nativeDefault;
  return obj.getConstants();
}
export function getBuildNumberLabel() {
  const items = ["0", "123456", "1234567890"];
  let str = "36020900000000";
  if (items.includes("36020900000000")) {
    const _HermesInternal = HermesInternal;
    str = "dev (" + "36020900000000" + ")";
  }
  return str;
}
