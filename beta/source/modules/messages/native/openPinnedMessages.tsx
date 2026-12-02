// Module ID: 12225
// Function ID: 12226
// Name: openPinnedMessages
// Dependencies: [11468, 5278, 2]
// Exports: default

// Module 12225 (openPinnedMessages)
import RootNavigationRef from "RootNavigationRef" /* 5278 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 11468 */;
import size from "module_2" /* 2 */;

const constants = ChannelDetailsConstants.ChannelDetailsNavigatorScreens;
const result = size.fileFinishedImporting("modules/messages/native/openPinnedMessages.tsx");

export default function openPinnedMessages(channelId, source) {
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  const tmp = null != rootNavigationRef && rootNavigationRef.isReady();
  if (tmp) {
    const obj2 = { initialRouteName: constants.PINNED_MESSAGES, channelId, source };
    rootNavigationRef.navigate("sidebar", obj2);
  }
};
