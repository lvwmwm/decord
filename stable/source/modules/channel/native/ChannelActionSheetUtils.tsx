// Module ID: 10807
// Function ID: 10808
// Name: ChannelActionSheetUtils
// Dependencies: [5797, 7645, 5900, 2]
// Exports: copyGuildChannelOrThreadLink

// Module 10807 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5797 */;
import ToastUtils from "ToastUtils" /* 5900 */;
import ClipboardUtils from "ClipboardUtils" /* 7645 */;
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
