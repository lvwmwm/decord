// Module ID: 10805
// Function ID: 10806
// Name: ChannelActionSheetUtils
// Dependencies: [5795, 7643, 5898, 2]
// Exports: copyGuildChannelOrThreadLink

// Module 10805 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5795 */;
import ToastUtils from "ToastUtils" /* 5898 */;
import ClipboardUtils from "ClipboardUtils" /* 7643 */;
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
