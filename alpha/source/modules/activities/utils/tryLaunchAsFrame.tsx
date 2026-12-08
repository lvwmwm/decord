// Module ID: 12194
// Function ID: 12195
// Name: tryLaunchAsFrame
// Dependencies: [2170, 5385, 12157, 5386, 12195, 9844, 2]
// Exports: tryLaunchAsFrame

// Module 12194 (tryLaunchAsFrame)
import FramesConstants from "FramesConstants" /* 5385 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5386 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 9844 */;
import getFrameSurfaces from "getFrameSurfaces" /* 12157 */;
import openFrameInAppChannelDefault from "openFrameInAppChannel" /* 12195 */;
import ApplicationStore from "ApplicationStore" /* 2170 */;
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
