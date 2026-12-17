// Module ID: 12197
// Function ID: 12198
// Name: openPinnedMessages
// Dependencies: [10774, 5488, 2]
// Exports: default

// Module 12197 (openPinnedMessages)
import RootNavigationRef from "RootNavigationRef" /* 5488 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10774 */;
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
