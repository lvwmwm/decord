// Module ID: 19727
// Function ID: 19728
// Name: ConjureChatEmptyState
// Dependencies: [2]
// Exports: chatEmptyState

// Module 19727 (ConjureChatEmptyState)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/chat/ConjureChatEmptyState.tsx");

export function chatEmptyState(connState) {
  connState = connState.connState;
  let str = "unavailable";
  if (!connState.historyUnavailable) {
    let str2 = "greeting";
    if (!tmp) {
      let str4;
      if ("failed" === connState) {
        str4 = "unavailable";
      } else {
        str4 = "loading";
      }
      str2 = str4;
    }
    str = str2;
  }
  return str;
}
