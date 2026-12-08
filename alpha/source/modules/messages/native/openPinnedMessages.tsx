// Module ID: 11946
// Function ID: 11947
// Name: openPinnedMessages
// Dependencies: [10619, 5366, 2]
// Exports: default

// Module 11946 (openPinnedMessages)
import RootNavigationRef from "RootNavigationRef" /* 5366 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10619 */;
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
