// Module ID: 11341
// Function ID: 11342
// Name: ChannelActionSheetUtils
// Dependencies: [6013, 7868, 6115, 2]
// Exports: copyGuildChannelOrThreadLink

// Module 11341 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 6013 */;
import ToastUtils from "ToastUtils" /* 6115 */;
import ClipboardUtils from "ClipboardUtils" /* 7868 */;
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
