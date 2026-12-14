// Module ID: 10901
// Function ID: 10902
// Name: ChannelActionSheetUtils
// Dependencies: [5849, 7701, 5952, 2]
// Exports: copyGuildChannelOrThreadLink

// Module 10901 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5849 */;
import ToastUtils from "ToastUtils" /* 5952 */;
import ClipboardUtils from "ClipboardUtils" /* 7701 */;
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
