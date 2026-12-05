// Module ID: 10719
// Function ID: 10720
// Name: ChannelActionSheetUtils
// Dependencies: [5823, 7669, 5924, 2]
// Exports: copyGuildChannelOrThreadLink

// Module 10719 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5823 */;
import ToastUtils from "ToastUtils" /* 5924 */;
import ClipboardUtils from "ClipboardUtils" /* 7669 */;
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
