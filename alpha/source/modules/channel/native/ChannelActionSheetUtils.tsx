// Module ID: 10651
// Function ID: 10652
// Name: ChannelActionSheetUtils
// Dependencies: [5759, 7602, 5860, 2]
// Exports: copyGuildChannelOrThreadLink

// Module 10651 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5759 */;
import ToastUtils from "ToastUtils" /* 5860 */;
import ClipboardUtils from "ClipboardUtils" /* 7602 */;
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
