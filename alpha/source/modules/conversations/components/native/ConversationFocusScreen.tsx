// Module ID: 12499
// Function ID: 12500
// Name: ConversationFocusScreen
// Dependencies: [19, 8612, 12339, 21, 1512, 504, 12500, 2]
// Exports: default

// Module 12499 (ConversationFocusScreen)
import Fragment from "Fragment" /* 21 */;
import ConversationFocusViewDefault from "ConversationFocusView" /* 12500 */;
import react from "react" /* 19 */;
import ConversationStore from "ConversationStore" /* 8612 */;
import SelectedConversationStore from "SelectedConversationStore" /* 12339 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conversations/components/native/ConversationFocusScreen.tsx");

export default function ConversationFocusScreen() {
  let channelId;
  let conversationId;
  let fullyHydrated;
  let isFullFetchPending;
  let messageId;
  let startMessageId;
  let obj = channelId(1512);
  const params = obj.useRoute().params;
  channelId = params.channelId;
  ({ conversationId, messageId } = params);
  const items = [SelectedConversationStore, ConversationStore];
  const items1 = [channelId];
  const obj2 = channelId(504);
  const messages = obj2.useStateFromStores(items, () => ConversationStore.getHydratedMessages(SelectedConversationStore.getSelectedConversationId(channelId)), items1);
  const items2 = [SelectedConversationStore, ConversationStore];
  const items3 = [channelId];
  const obj3 = channelId(504);
  const stateFromStoresObject = obj3.useStateFromStoresObject(items2, () => {
    let startMessageId;
    const obj = { fullyHydrated: ConversationStore.isFullyHydrated(SelectedConversationStore.getSelectedConversationId(channelId)), isFullFetchPending: ConversationStore.isConversationFetchPending(SelectedConversationStore.getSelectedConversationId(channelId), true), startMessageId };
    const conversation = ConversationStore.getConversation(SelectedConversationStore.getSelectedConversationId(channelId));
    startMessageId = undefined;
    if (conversation != null) {
      startMessageId = conversation.startMessageId;
    }
    if (startMessageId == null) {
      startMessageId = null;
    }
    return obj;
  }, items3);
  ({ fullyHydrated, isFullFetchPending, startMessageId } = stateFromStoresObject);
  return jsx(ConversationFocusViewDefault, { channelId, conversationId, jumpMessageId, messages, fullyHydrated, isFullFetchPending, startMessageId });
};
