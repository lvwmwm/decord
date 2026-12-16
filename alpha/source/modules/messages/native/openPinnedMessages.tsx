// Module ID: 12184
// Function ID: 12185
// Name: openPinnedMessages
// Dependencies: [10762, 5482, 2]
// Exports: default

// Module 12184 (openPinnedMessages)
import RootNavigationRef from "RootNavigationRef" /* 5482 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10762 */;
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
