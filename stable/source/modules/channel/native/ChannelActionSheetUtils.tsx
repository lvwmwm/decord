// Module ID: 11559
// Function ID: 11560
// Name: ChannelActionSheetUtils
// Dependencies: [6859, 7596, 5782, 2]
// Exports: copyGuildChannelOrThreadLink

// Module 11559 (ChannelActionSheetUtils)
import ToastUtils from "ToastUtils" /* 5782 */;
import ChannelUtils from "ChannelUtils" /* 6859 */;
import ClipboardUtils from "ClipboardUtils" /* 7596 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/native/ChannelActionSheetUtils.tsx");

export function copyGuildChannelOrThreadLink(guild_id, id) {
  const obj = ChannelUtils;
  const channelPermalink = obj.getChannelPermalink(guild_id, id);
  const obj2 = ClipboardUtils;
  obj2.copy(channelPermalink);
  const obj3 = ToastUtils;
  obj3.presentLinkCopied();
}
