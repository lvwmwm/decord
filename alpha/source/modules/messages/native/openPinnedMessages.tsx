// Module ID: 11847
// Function ID: 11848
// Name: openPinnedMessages
// Dependencies: [10522, 5395, 2]
// Exports: default

// Module 11847 (openPinnedMessages)
import RootNavigationRef from "RootNavigationRef" /* 5395 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10522 */;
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
