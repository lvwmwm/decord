// Module ID: 11222
// Function ID: 11223
// Name: ChannelActionSheetUtils
// Dependencies: [5915, 7768, 6017, 2]
// Exports: copyGuildChannelOrThreadLink

// Module 11222 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5915 */;
import ToastUtils from "ToastUtils" /* 6017 */;
import ClipboardUtils from "ClipboardUtils" /* 7768 */;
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
