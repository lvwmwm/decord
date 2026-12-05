// Module ID: 14606
// Function ID: 14607
// Name: removeCustomStatus
// Dependencies: [14604, 2]
// Exports: default

// Module 14606 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 14604 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
