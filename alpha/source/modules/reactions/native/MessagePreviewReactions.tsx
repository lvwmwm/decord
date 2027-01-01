// Module ID: 12150
// Function ID: 12151
// Name: MessagePreviewReactions
// Dependencies: [19, 8613, 9206, 21, 504, 7835, 7862, 12134, 2]
// Exports: default

// Module 12150 (MessagePreviewReactions)
import Fragment from "Fragment" /* 21 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7835 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7862 */;
import react from "react" /* 19 */;
import ConversationStore from "ConversationStore" /* 8613 */;
import MessagePreviewStore from "MessagePreviewStore" /* 9206 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let closure_6 = [];
const result = size.fileFinishedImporting("modules/reactions/native/MessagePreviewReactions.tsx");

export default function MessagePreviewReactions(messageId) {
  let channelId;
  let emoji;
  let tmp4Result;
  messageId = messageId.messageId;
  let tmp = messageId;
  ({ channelId, emoji } = messageId);
  const items = [MessagePreviewStore, ConversationStore];
  const items1 = [messageId];
  const obj = messageId(504);
  const stateFromStores = obj.useStateFromStores(items, () => {
    let message = MessagePreviewStore.getMessage(messageId);
    const tmp = messageId;
    if (message == null) {
      message = ConversationStore.getMessage(tmp);
    }
    return null != message ? message.reactions : closure_6;
  }, items1);
  const tmp3 = useAnalyticsLocationsDefault;
  const AnalyticsLocationProvider = messageId(7835).AnalyticsLocationProvider;
  if (stateFromStores.length > 0) {
    const obj3 = { channelId, messageId, emoji, reactions: stateFromStores };
    tmp4Result = tmp4(tmp(12134).MessageReactionsContent, obj3);
  } else {
    tmp4Result = tmp4(tmp(12134).MessageReactionsEmpty, {});
  }
  return <AnalyticsLocationProvider value={tmp3(AnalyticsLocationDefault.MESSAGE_PREVIEW_REACTIONS).analyticsLocations}>{tmp4Result}</AnalyticsLocationProvider>;
};
