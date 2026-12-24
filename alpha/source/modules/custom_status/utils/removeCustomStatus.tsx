// Module ID: 15235
// Function ID: 15236
// Name: removeCustomStatus
// Dependencies: [15233, 2]
// Exports: default

// Module 15235 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 15233 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
