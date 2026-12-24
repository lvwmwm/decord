// Module ID: 16100
// Function ID: 16101
// Name: ConversationPreviewStore
// Dependencies: [12346, 8614, 5971, 1460, 572, 2]

// Module 16100 (ConversationPreviewStore)
import DispatcherDefault from "Dispatcher" /* 572 */;
import LRUCacheDefault from "LRUCache" /* 1460 */;
import ConversationConstants from "ConversationConstants" /* 5971 */;
import ConversationConsumerStore from "ConversationConsumerStore" /* 12346 */;
import ConversationStore from "ConversationStore" /* 8614 */;
import size from "module_2" /* 2 */;

function removeMissingConversations() {
  let flag = false;
  const keys = navigation.keys();
  const iter = keys[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    let obj = ConversationStore;
    let tmp4 = null == ConversationStore.getConversation(nextResult);
    if (tmp4) {
      tmp4 = null == obj.getRecordRequestId(tmp3);
    }
    if (tmp4) {
      let delResult = navigation.del(tmp3);
      flag = true;
    }
    continue;
  }
  return flag;
}
function resetState() {
  navigation.reset();
}
let obj = { max: ConversationConstants.MAX_PREVIEW_CONVERSATIONS };
let tmp3 = new LRUCacheDefault(obj);
class ConversationPreviewStore extends ConversationConsumerStore {
  initialize() {
    this.waitFor(ConversationStore);
  }
  hasConversation(arg0) {
    return navigation.has(arg0);
  }
  getRetainedConversationIds() {
    return navigation.keys();
  }
}
const prototype = ConversationPreviewStore.prototype;
ConversationPreviewStore.displayName = "ConversationPreviewStore";
const obj2 = {
  CONVERSATION_PREVIEW_OPEN: function handlePreviewOpen(conversationId) {
    conversationId = conversationId.conversationId;
    const obj = navigation;
    if (true === navigation.get(conversationId)) {
      return false;
    } else {
      const result = obj.set(conversationId, true);
    }
  },
  CONVERSATION_FETCH_FAILURE: removeMissingConversations,
  CHANNEL_DELETE: removeMissingConversations,
  GUILD_DELETE: removeMissingConversations,
  CONNECTION_OPEN: resetState,
  LOGOUT: resetState
};
const conversationPreviewStore = new ConversationPreviewStore(DispatcherDefault, obj2);
let result = size.fileFinishedImporting("modules/conversations/ConversationPreviewStore.tsx");

export default conversationPreviewStore;
