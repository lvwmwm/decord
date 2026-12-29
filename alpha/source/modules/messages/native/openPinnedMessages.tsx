// Module ID: 12599
// Function ID: 12600
// Name: openPinnedMessages
// Dependencies: [10884, 5544, 2]
// Exports: default

// Module 12599 (openPinnedMessages)
import RootNavigationRef from "RootNavigationRef" /* 5544 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10884 */;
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
