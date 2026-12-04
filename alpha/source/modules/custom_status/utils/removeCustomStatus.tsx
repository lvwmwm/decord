// Module ID: 14604
// Function ID: 14605
// Name: removeCustomStatus
// Dependencies: [14602, 2]
// Exports: default

// Module 14604 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 14602 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
