// Module ID: 12187
// Function ID: 12188
// Name: conjureBackgroundFramePlatform
// Dependencies: [5579, 5582, 5580, 12188, 10108, 12189, 12192, 5581, 5966, 2]

// Module 12187 (conjureBackgroundFramePlatform)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5582 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 10108 */;
import isConjureAppChannelFrameDefault from "isConjureAppChannelFrame" /* 12188 */;
import conjureAppPictureInPictureFrames from "conjureAppPictureInPictureFrames" /* 12189 */;
import FramePoolManagerDefault from "FramePoolManager" /* 12192 */;
import FramesStore from "FramesStore" /* 5579 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let tmp;
const transitionToChannel = tmp(5966);
const ActivityPanelModes = ActivityPanelConstants.ActivityPanelModes;
({ asLaunched: hasOwnProperty, FrameLayoutModes: metroRequire } = FramesConstants);
let obj = {
  isInHostWindow() {
    return false;
  },
  isActivityPopoutOpen() {
    return false;
  },
  hasOwnPictureInPicture(frame) {
    return isConjureAppChannelFrameDefault(frame);
  },
  isPictureInPicture(frame) {
    const tmp = hasOwnProperty(frame);
    let activityPanelMode;
    if (tmp != null) {
      activityPanelMode = tmp.data.activityPanelMode;
    }
    return activityPanelMode === ActivityPanelModes.PIP;
  },
  enterPictureInPicture(frameId) {
    const obj = FramesActionCreatorsDefault;
    obj.updateFramePanelMode(frameId, ActivityPanelModes.PIP);
    const obj2 = FramesActionCreatorsDefault;
    const obj3 = { frameId, layoutMode: metroRequire.PIP };
    const result = obj2.updateFrameLayoutMode(obj3);
  },
  exitMainSlotPictureInPicture(id) {
    const obj = FramesActionCreatorsDefault;
    obj.demoteMainFrame(id);
  },
  isOnScreen(id) {
    const frame = FramesStore.getFrame(id);
    let tmp2 = null == frame;
    if (!tmp2) {
      const obj = conjureAppPictureInPictureFrames;
      tmp2 = !obj.isConjureAppPictureInPictureFrame(frame);
    }
    if (tmp2) {
      const obj2 = FramePoolManagerDefault;
      tmp2 = null != obj2.getWinningTarget(id);
    }
    return tmp2;
  },
  openSurfaceChannel(surface, channel) {
    let flag = surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
    if (flag) {
      const tmpResult = transitionToChannel;
      tmpResult.transitionToChannel(channel.id);
      flag = true;
    }
    return flag;
  },
  openPinnedApp() {
    return false;
  },
  focusMainSlotFrame(id) {
    const obj = FramesActionCreatorsDefault;
    obj.updateFramePanelMode(id, ActivityPanelModes.PANEL);
    const obj2 = FramesActionCreatorsDefault;
    const obj3 = { frameId: id, layoutMode: metroRequire.FOCUSED };
    const result = obj2.updateFrameLayoutMode(obj3);
    return true;
  }
};
let result = size.fileFinishedImporting("modules/conjure/background_frames/conjureBackgroundFramePlatform.native.tsx");

export default obj;
