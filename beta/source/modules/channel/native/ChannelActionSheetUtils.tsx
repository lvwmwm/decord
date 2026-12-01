// Module ID: 11501
// Function ID: 11502
// Name: ChannelActionSheetUtils
// Dependencies: [6802, 7539, 5725, 2]
// Exports: copyGuildChannelOrThreadLink

// Module 11501 (ChannelActionSheetUtils)
import ToastUtils from "ToastUtils" /* 5725 */;
import ChannelUtils from "ChannelUtils" /* 6802 */;
import ClipboardUtils from "ClipboardUtils" /* 7539 */;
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
