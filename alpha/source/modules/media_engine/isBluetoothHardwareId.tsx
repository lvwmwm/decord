// Module ID: 5593
// Function ID: 5594
// Name: isBluetoothHardwareId
// Dependencies: [2]
// Exports: default

// Module 5593 (isBluetoothHardwareId)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_engine/isBluetoothHardwareId.tsx");

export default function isBluetoothHardwareId(arg0) {
  let isMatch = null != arg0;
  if (isMatch) {
    const obj = /^(?:BTHENUM|BTHHFENUM|BTHLEDEVICE|BTHLE)\\/i;
    isMatch = obj.test(arg0);
  }
  return isMatch;
};
