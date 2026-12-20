// Module ID: 12356
// Function ID: 12357
// Name: openPinnedMessages
// Dependencies: [10765, 5445, 2]
// Exports: default

// Module 12356 (openPinnedMessages)
import RootNavigationRef from "RootNavigationRef" /* 5445 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10765 */;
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
