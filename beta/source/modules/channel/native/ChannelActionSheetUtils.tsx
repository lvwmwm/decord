// Module ID: 11336
// Function ID: 11337
// Name: ChannelActionSheetUtils
// Dependencies: [6011, 7866, 6113, 2]
// Exports: copyGuildChannelOrThreadLink

// Module 11336 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 6011 */;
import ToastUtils from "ToastUtils" /* 6113 */;
import ClipboardUtils from "ClipboardUtils" /* 7866 */;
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
