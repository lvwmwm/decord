// Module ID: 10916
// Function ID: 10917
// Name: hasSecondaryViewChat
// Dependencies: [5095, 5091, 1071, 10917, 2]
// Exports: default

// Module 10916 (hasSecondaryViewChat)
import Constants from "Constants" /* 1071 */;
import ChannelRecord from "ChannelRecord" /* 5095 */;
import conjureDMAppChannel from "conjureDMAppChannel" /* 10917 */;
import ChannelStore from "ChannelStore" /* 5091 */;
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
  const channel = obj.getChannel(arg0);
  let isDMAppChannelResult = null != channel;
  if (isDMAppChannelResult) {
    const obj2 = conjureDMAppChannel;
    isDMAppChannelResult = obj2.isDMAppChannel(channel);
  }
  return isDMAppChannelResult;
};
