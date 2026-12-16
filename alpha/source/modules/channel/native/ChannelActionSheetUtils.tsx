// Module ID: 10978
// Function ID: 10979
// Name: ChannelActionSheetUtils
// Dependencies: [5918, 7771, 6021, 2]
// Exports: copyGuildChannelOrThreadLink

// Module 10978 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5918 */;
import ToastUtils from "ToastUtils" /* 6021 */;
import ClipboardUtils from "ClipboardUtils" /* 7771 */;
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
