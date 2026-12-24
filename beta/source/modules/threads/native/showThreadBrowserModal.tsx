// Module ID: 11351
// Function ID: 11352
// Name: showThreadBrowserModal
// Dependencies: [10878, 8484, 5542, 2]
// Exports: default

// Module 11351 (showThreadBrowserModal)
import RootNavigationRef from "RootNavigationRef" /* 5542 */;
import ThreadUtils from "ThreadUtils" /* 8484 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10878 */;
import size from "module_2" /* 2 */;

const constants = ChannelDetailsConstants.ChannelDetailsNavigatorScreens;
let result = size.fileFinishedImporting("modules/threads/native/showThreadBrowserModal.tsx");

export default function showThreadBrowserModal(id) {
  const obj = ThreadUtils;
  const result = obj.trackThreadBrowserOpened();
  const obj2 = RootNavigationRef;
  const rootNavigationRef = obj2.getRootNavigationRef();
  const tmp2 = null != rootNavigationRef && rootNavigationRef.isReady();
  if (tmp2) {
    const obj3 = { channelId: id.id, initialRouteName: constants.THREADS };
    rootNavigationRef.navigate("sidebar", obj3);
  }
};
