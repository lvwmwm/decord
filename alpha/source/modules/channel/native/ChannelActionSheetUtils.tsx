// Module ID: 10769
// Function ID: 10770
// Name: ChannelActionSheetUtils
// Dependencies: [5794, 7642, 5897, 2]
// Exports: copyGuildChannelOrThreadLink

// Module 10769 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5794 */;
import ToastUtils from "ToastUtils" /* 5897 */;
import ClipboardUtils from "ClipboardUtils" /* 7642 */;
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
