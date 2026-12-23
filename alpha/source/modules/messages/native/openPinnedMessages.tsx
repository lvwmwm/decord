// Module ID: 12515
// Function ID: 12516
// Name: openPinnedMessages
// Dependencies: [10880, 5544, 2]
// Exports: default

// Module 12515 (openPinnedMessages)
import RootNavigationRef from "RootNavigationRef" /* 5544 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10880 */;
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
