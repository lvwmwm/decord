// Module ID: 11879
// Function ID: 11880
// Name: useSelectedConversation
// Dependencies: [8429, 11880, 504, 2]
// Exports: default

// Module 11879 (useSelectedConversation)
import ConversationStore from "ConversationStore" /* 8429 */;
import SelectedConversationStore from "SelectedConversationStore" /* 11880 */;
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
