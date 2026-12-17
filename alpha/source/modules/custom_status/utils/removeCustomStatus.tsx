// Module ID: 14958
// Function ID: 14959
// Name: removeCustomStatus
// Dependencies: [14956, 2]
// Exports: default

// Module 14958 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 14956 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
