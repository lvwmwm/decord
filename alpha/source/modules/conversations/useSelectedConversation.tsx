// Module ID: 12570
// Function ID: 12571
// Name: useSelectedConversation
// Dependencies: [8613, 12571, 504, 2]
// Exports: default

// Module 12570 (useSelectedConversation)
import ConversationStore from "ConversationStore" /* 8613 */;
import SelectedConversationStore from "SelectedConversationStore" /* 12571 */;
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
