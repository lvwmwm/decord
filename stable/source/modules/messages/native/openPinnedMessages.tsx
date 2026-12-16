// Module ID: 11939
// Function ID: 11940
// Name: openPinnedMessages
// Dependencies: [10611, 5365, 2]
// Exports: default

// Module 11939 (openPinnedMessages)
import RootNavigationRef from "RootNavigationRef" /* 5365 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10611 */;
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
