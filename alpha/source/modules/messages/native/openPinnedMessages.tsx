// Module ID: 12053
// Function ID: 12054
// Name: openPinnedMessages
// Dependencies: [10685, 5416, 2]
// Exports: default

// Module 12053 (openPinnedMessages)
import RootNavigationRef from "RootNavigationRef" /* 5416 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10685 */;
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
