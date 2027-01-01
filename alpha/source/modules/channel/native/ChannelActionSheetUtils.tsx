// Module ID: 11565
// Function ID: 11566
// Name: ChannelActionSheetUtils
// Dependencies: [6014, 7869, 6116, 2]
// Exports: copyGuildChannelOrThreadLink

// Module 11565 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 6014 */;
import ToastUtils from "ToastUtils" /* 6116 */;
import ClipboardUtils from "ClipboardUtils" /* 7869 */;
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
