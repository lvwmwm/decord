// Module ID: 10870
// Function ID: 10871
// Name: ChannelActionSheetUtils
// Dependencies: [5846, 7695, 5949, 2]
// Exports: copyGuildChannelOrThreadLink

// Module 10870 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5846 */;
import ToastUtils from "ToastUtils" /* 5949 */;
import ClipboardUtils from "ClipboardUtils" /* 7695 */;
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
