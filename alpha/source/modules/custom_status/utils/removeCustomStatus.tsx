// Module ID: 15399
// Function ID: 15400
// Name: removeCustomStatus
// Dependencies: [15397, 2]
// Exports: default

// Module 15399 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 15397 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
