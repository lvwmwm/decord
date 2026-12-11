// Module ID: 12037
// Function ID: 12038
// Name: openPinnedMessages
// Dependencies: [10677, 5418, 2]
// Exports: default

// Module 12037 (openPinnedMessages)
import RootNavigationRef from "RootNavigationRef" /* 5418 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10677 */;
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
