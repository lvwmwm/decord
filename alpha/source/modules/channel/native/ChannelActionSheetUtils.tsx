// Module ID: 10990
// Function ID: 10991
// Name: ChannelActionSheetUtils
// Dependencies: [5934, 7786, 6036, 2]
// Exports: copyGuildChannelOrThreadLink

// Module 10990 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5934 */;
import ToastUtils from "ToastUtils" /* 6036 */;
import ClipboardUtils from "ClipboardUtils" /* 7786 */;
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
