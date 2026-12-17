// Module ID: 11995
// Function ID: 11996
// Name: useSelectedConversation
// Dependencies: [8525, 11996, 504, 2]
// Exports: default

// Module 11995 (useSelectedConversation)
import ConversationStore from "ConversationStore" /* 8525 */;
import SelectedConversationStore from "SelectedConversationStore" /* 11996 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conversations/useSelectedConversation.tsx");

export default function useSelectedConversation(arg0) {
  let closure_0;
  _require = arg0;
  const items = [SelectedConversationStore, ConversationStore];
  const items1 = [arg0];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => ConversationStore.getConversation(SelectedConversationStore.getSelectedConversationId(closure_0)), items1);
};
