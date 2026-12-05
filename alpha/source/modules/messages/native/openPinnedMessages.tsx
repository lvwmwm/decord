// Module ID: 11848
// Function ID: 11849
// Name: openPinnedMessages
// Dependencies: [10523, 5395, 2]
// Exports: default

// Module 11848 (openPinnedMessages)
import RootNavigationRef from "RootNavigationRef" /* 5395 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10523 */;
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
