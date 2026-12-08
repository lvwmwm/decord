// Module ID: 14723
// Function ID: 14724
// Name: removeCustomStatus
// Dependencies: [14721, 2]
// Exports: default

// Module 14723 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 14721 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
