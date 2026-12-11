// Module ID: 12024
// Function ID: 12025
// Name: openPinnedMessages
// Dependencies: [10668, 5414, 2]
// Exports: default

// Module 12024 (openPinnedMessages)
import RootNavigationRef from "RootNavigationRef" /* 5414 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10668 */;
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
