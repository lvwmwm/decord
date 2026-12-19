// Module ID: 12177
// Function ID: 12178
// Name: useSelectedConversation
// Dependencies: [8512, 12178, 504, 2]
// Exports: default

// Module 12177 (useSelectedConversation)
import ConversationStore from "ConversationStore" /* 8512 */;
import SelectedConversationStore from "SelectedConversationStore" /* 12178 */;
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
