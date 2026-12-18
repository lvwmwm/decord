// Module ID: 14989
// Function ID: 14990
// Name: removeCustomStatus
// Dependencies: [14987, 2]
// Exports: default

// Module 14989 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 14987 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
