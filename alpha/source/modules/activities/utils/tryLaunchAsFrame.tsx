// Module ID: 12094
// Function ID: 12095
// Name: tryLaunchAsFrame
// Dependencies: [2169, 5414, 12057, 5415, 12095, 9865, 2]
// Exports: tryLaunchAsFrame

// Module 12094 (tryLaunchAsFrame)
import FramesConstants from "FramesConstants" /* 5414 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5415 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 9865 */;
import getFrameSurfaces from "getFrameSurfaces" /* 12057 */;
import openFrameInAppChannelDefault from "openFrameInAppChannel" /* 12095 */;
import ApplicationStore from "ApplicationStore" /* 2169 */;
import size from "module_2" /* 2 */;

const MAIN_SURFACE = FramesConstants.MAIN_SURFACE;
const result = size.fileFinishedImporting("modules/activities/utils/tryLaunchAsFrame.tsx");

export function tryLaunchAsFrame(channelId) {
  let analyticsContext;
  let application;
  let applicationId;
  let flag;
  let launch;
  let preferAppChannel;
  ({ applicationId, application } = channelId);
  if (application === undefined) {
    application = ApplicationStore.getApplication(applicationId);
  }
  ({ launch, analyticsContext, preferAppChannel } = channelId);
  if (preferAppChannel === undefined) {
    preferAppChannel = false;
  }
  channelId = channelId.channelId;
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  const hasItem = frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
  if (!frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL)) {
    flag = hasItem;
    if (flag) {
      const obj2 = { applicationId, surface: MAIN_SURFACE, launch, analyticsContext };
      const obj3 = FramesActionCreatorsDefault;
      obj3.launchFrame(obj2);
      flag = true;
    }
  } else {
    const obj4 = { applicationId, channelId, launch, analyticsContext };
    openFrameInAppChannelDefault(obj4);
    flag = true;
  }
  return flag;
}
