// Module ID: 10820
// Function ID: 10821
// Name: showThreadBrowserModal
// Dependencies: [10609, 8247, 5363, 2]
// Exports: default

// Module 10820 (showThreadBrowserModal)
import RootNavigationRef from "RootNavigationRef" /* 5363 */;
import ThreadUtils from "ThreadUtils" /* 8247 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10609 */;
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
