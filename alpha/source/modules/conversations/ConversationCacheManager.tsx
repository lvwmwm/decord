// Module ID: 20501
// Function ID: 20502
// Name: ConversationCacheManager
// Dependencies: [12124, 20502, 8515, 11986, 7690, 2]

// Module 20501 (ConversationCacheManager)
import SelectedConversationStoreDefault from "SelectedConversationStore" /* 11986 */;
import ChannelConversationsStore from "ChannelConversationsStore" /* 12124 */;
import ConversationPreviewStore from "ConversationPreviewStore" /* 20502 */;
import ConversationStore from "ConversationStore" /* 8515 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7690 */;
import size from "module_2" /* 2 */;

let set;

function prune() {
  set = new Set();
  for (const item10011 of items) {
    let retainedConversationIds = item10011.getRetainedConversationIds();
    for (const item10018 of retainedConversationIds) {
      let addResult = set.add(item10018);
      continue;
    }
    continue;
  }
  ConversationStore.retainWhere((arg0) => set.has(arg0));
}
const items = [ChannelConversationsStore, ConversationPreviewStore, SelectedConversationStoreDefault];
class ConversationCacheManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    const obj = { CHANNEL_CONVERSATIONS_FETCH_SUCCESS: prune, CONVERSATION_PREVIEW_OPEN: prune, CONVERSATION_FETCH_SUCCESS: prune, CONVERSATION_FETCH_FAILURE: prune, CONVERSATION_MESSAGES_FETCH_SUCCESS: prune, SET_SELECTED_CONVERSATION: prune, CLEAR_CONVERSATION_SELECTION: prune, CHANNEL_SELECT: prune, CHANNEL_DELETE: prune, GUILD_DELETE: prune, LOGOUT: prune };
    applyArgumentsResult.actions = obj;
    return applyArgumentsResult;
  }
}
const conversationCacheManager = new ConversationCacheManager();
const result = size.fileFinishedImporting("modules/conversations/ConversationCacheManager.tsx");

export default conversationCacheManager;
