// Module ID: 14828
// Function ID: 14829
// Name: removeCustomStatus
// Dependencies: [14826, 2]
// Exports: default

// Module 14828 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 14826 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
