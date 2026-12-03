// Module ID: 11969
// Function ID: 11970
// Name: trackRepliedMessageClicked
// Dependencies: [8331, 1071, 9410, 5535, 2]
// Exports: default

// Module 11969 (trackRepliedMessageClicked)
import Constants from "Constants" /* 1071 */;
import AppAnalyticsUtils from "AppAnalyticsUtils" /* 5535 */;
import ReferencedMessageStore from "ReferencedMessageStore" /* 8331 */;
import maybeCreateMessageRecordFromSnapshotDefault from "maybeCreateMessageRecordFromSnapshot" /* 9410 */;
import size from "module_2" /* 2 */;

const ReferencedMessageState = ReferencedMessageStore.ReferencedMessageState;
const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/replies/trackRepliedMessageClicked.tsx");

export default function trackRepliedMessageClicked(messageReference, state, channel_id) {
  messageReference = messageReference.messageReference;
  let message_id;
  if (messageReference != null) {
    message_id = messageReference.message_id;
  }
  let tmp3 = null;
  let tmp4 = null;
  const tmp2 = ReferencedMessageState;
  if (state.state === ReferencedMessageState.LOADED) {
    const tmp10 = maybeCreateMessageRecordFromSnapshotDefault(state.message);
    const content = tmp10.content;
    let num;
    const tmp5 = tmp10.attachments.length > 0 || tmp10.embeds.length > 0 || tmp10.stickerItems.length > 0 || tmp10.stickers.length > 0;
    if (content != null) {
      num = content.length;
    }
    if (num == null) {
      num = 0;
    }
    tmp3 = num;
    tmp4 = tmp5;
  }
  const guild_id = channel_id.guild_id;
  const trackWithMetadata = AppAnalyticsUtils.trackWithMetadata;
  const REPLIED_MESSAGE_CLICKED = AnalyticEvents.REPLIED_MESSAGE_CLICKED;
  AppAnalyticsUtils;
  const obj = { guild_id, channel_id: channel_id.id, reply_message_id: messageReference.id, replied_message_id: message_id, replied_message_is_loaded: state.state === tmp2.LOADED, replied_message_has_media: tmp4, replied_message_length: tmp3 };
  trackWithMetadata(REPLIED_MESSAGE_CLICKED, obj);
};
