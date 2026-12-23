// Module ID: 15225
// Function ID: 15226
// Name: removeCustomStatus
// Dependencies: [15223, 2]
// Exports: default

// Module 15225 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 15223 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
