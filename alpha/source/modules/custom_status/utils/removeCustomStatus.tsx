// Module ID: 14809
// Function ID: 14810
// Name: removeCustomStatus
// Dependencies: [14807, 2]
// Exports: default

// Module 14809 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 14807 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
