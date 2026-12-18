// Module ID: 11011
// Function ID: 11012
// Name: ChannelActionSheetUtils
// Dependencies: [5943, 7796, 6045, 2]
// Exports: copyGuildChannelOrThreadLink

// Module 11011 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5943 */;
import ToastUtils from "ToastUtils" /* 6045 */;
import ClipboardUtils from "ClipboardUtils" /* 7796 */;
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
