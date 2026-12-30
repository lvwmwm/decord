// Module ID: 11395
// Function ID: 11396
// Name: hasSecondaryViewChat
// Dependencies: [5253, 5250, 1071, 1383, 7908, 2]
// Exports: default

// Module 11395 (hasSecondaryViewChat)
import Constants from "Constants" /* 1071 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import ChannelRecord from "ChannelRecord" /* 5253 */;
import conjureDMAppChannel from "conjureDMAppChannel" /* 7908 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import size from "module_2" /* 2 */;

const isChannelChatInSidebar = ChannelRecord.isChannelChatInSidebar;
const ChannelTypes = Constants.ChannelTypes;
const result = size.fileFinishedImporting("modules/app_channels/hasSecondaryViewChat.tsx");

export default function hasSecondaryViewChat(arg0) {
  const basicChannel = ChannelStore.getBasicChannel(arg0);
  const obj = ChannelStore;
  if (null != basicChannel) {
    if (isChannelChatInSidebar(basicChannel.type)) {
      return true;
    } else if (basicChannel.type !== ChannelTypes.DM) {
      return false;
    }
  }
  const obj2 = PlatformUtils;
  if (!obj2.isAndroid()) {
    const tmp4Result = PlatformUtils;
    if (!tmp4Result.isIOS()) {
      return false;
    }
  }
  const channel = obj.getChannel(arg0);
  let isDMAppChannelResult = null != channel;
  if (isDMAppChannelResult) {
    const tmp4Result2 = conjureDMAppChannel;
    isDMAppChannelResult = tmp4Result2.isDMAppChannel(channel);
  }
  return isDMAppChannelResult;
};
