// Module ID: 11356
// Function ID: 11357
// Name: showThreadBrowserModal
// Dependencies: [10883, 8488, 5544, 2]
// Exports: default

// Module 11356 (showThreadBrowserModal)
import RootNavigationRef from "RootNavigationRef" /* 5544 */;
import ThreadUtils from "ThreadUtils" /* 8488 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10883 */;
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
