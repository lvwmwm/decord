// Module ID: 10833
// Function ID: 10834
// Name: ChannelActionSheetUtils
// Dependencies: [5812, 7661, 5915, 2]
// Exports: copyGuildChannelOrThreadLink

// Module 10833 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5812 */;
import ToastUtils from "ToastUtils" /* 5915 */;
import ClipboardUtils from "ClipboardUtils" /* 7661 */;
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
