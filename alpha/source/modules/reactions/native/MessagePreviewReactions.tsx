// Module ID: 11657
// Function ID: 11658
// Name: MessagePreviewReactions
// Dependencies: [19, 8515, 9091, 21, 504, 7737, 7764, 11641, 2]
// Exports: default

// Module 11657 (MessagePreviewReactions)
import Fragment from "Fragment" /* 21 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7737 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7764 */;
import react from "react" /* 19 */;
import ConversationStore from "ConversationStore" /* 8515 */;
import MessagePreviewStore from "MessagePreviewStore" /* 9091 */;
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
  const AnalyticsLocationProvider = messageId(7737).AnalyticsLocationProvider;
  if (stateFromStores.length > 0) {
    const obj3 = { channelId, messageId, emoji, reactions: stateFromStores };
    tmp4Result = tmp4(tmp(11641).MessageReactionsContent, obj3);
  } else {
    tmp4Result = tmp4(tmp(11641).MessageReactionsEmpty, {});
  }
  return <AnalyticsLocationProvider value={tmp3(AnalyticsLocationDefault.MESSAGE_PREVIEW_REACTIONS).analyticsLocations}>{tmp4Result}</AnalyticsLocationProvider>;
};
