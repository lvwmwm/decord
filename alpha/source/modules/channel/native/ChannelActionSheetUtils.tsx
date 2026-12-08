// Module ID: 10815
// Function ID: 10816
// Name: ChannelActionSheetUtils
// Dependencies: [5798, 7647, 5901, 2]
// Exports: copyGuildChannelOrThreadLink

// Module 10815 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5798 */;
import ToastUtils from "ToastUtils" /* 5901 */;
import ClipboardUtils from "ClipboardUtils" /* 7647 */;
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
