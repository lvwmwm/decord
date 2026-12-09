// Module ID: 11507
// Function ID: 11508
// Name: MessagePreviewReactions
// Dependencies: [19, 8393, 8961, 21, 504, 7627, 7654, 11491, 2]
// Exports: default

// Module 11507 (MessagePreviewReactions)
import Fragment from "Fragment" /* 21 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7627 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7654 */;
import react from "react" /* 19 */;
import ConversationStore from "ConversationStore" /* 8393 */;
import MessagePreviewStore from "MessagePreviewStore" /* 8961 */;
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
  const AnalyticsLocationProvider = messageId(7627).AnalyticsLocationProvider;
  if (stateFromStores.length > 0) {
    const obj3 = { channelId, messageId, emoji, reactions: stateFromStores };
    tmp4Result = tmp4(tmp(11491).MessageReactionsContent, obj3);
  } else {
    tmp4Result = tmp4(tmp(11491).MessageReactionsEmpty, {});
  }
  return <AnalyticsLocationProvider value={tmp3(AnalyticsLocationDefault.MESSAGE_PREVIEW_REACTIONS).analyticsLocations}>{tmp4Result}</AnalyticsLocationProvider>;
};
