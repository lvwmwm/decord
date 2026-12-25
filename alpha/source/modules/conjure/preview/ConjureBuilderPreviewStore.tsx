// Module ID: 15553
// Function ID: 15554
// Name: ConjureBuilderPreviewStore
// Dependencies: [5579, 5580, 2154, 504, 572, 2]

// Module 15553 (ConjureBuilderPreviewStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import EmbeddedActivityOrientationLockState from "EmbeddedActivityOrientationLockState" /* 2154 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import FramesStore from "FramesStore" /* 5579 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
let c4 = null;
let c5 = null;
let c6 = false;
let closure_7 = false;
const Store = get_initializedDefault.Store;
class ConjureBuilderPreviewStore extends Store {
  initialize() {
    this.waitFor(FramesStore);
  }
  getBuilderPreviewApplicationId() {
    return c4;
  }
  getPhoneLensApplicationId() {
    return c5;
  }
  getLastBuilderPreviewApplicationId() {
    return c5;
  }
  isBuilderPreviewMobile() {
    return c6;
  }
  isBuilderPreviewLandscape() {
    return closure_7;
  }
}
const prototype = ConjureBuilderPreviewStore.prototype;
const obj = {
  LOGOUT: function handleLogout() {
    if (null == c4) {
      if (null == c5) {
        const tmp2 = c6;
        if (!tmp2) {
          const tmp3 = closure_7;
          if (!tmp3) {
            return false;
          }
        }
      }
    }
    c4 = null;
    c5 = null;
    c6 = false;
    closure_7 = false;
  },
  CONJURE_BUILDER_PREVIEW_APPLICATION_SET: function handleBuilderPreviewApplicationSet(applicationId) {
    applicationId = applicationId.applicationId;
    if (applicationId === applicationId) {
      return false;
    } else {
      const tmp2 = null != applicationId && applicationId !== applicationId;
      if (tmp2) {
        let someResult = null != applicationId;
        if (someResult) {
          const allFrames = FramesStore.getAllFrames();
          someResult = allFrames.some((applicationId) => {
            const tmp = applicationId.applicationId === closure_0 && isLaunched(applicationId) && applicationId.data.orientationLock === EmbeddedActivityOrientationLockState.EmbeddedActivityOrientationLockState.LANDSCAPE;
            return tmp;
          });
        }
        closure_7 = someResult;
      }
    }
  },
  CONJURE_BUILDER_PREVIEW_MOBILE_SET: function handleBuilderPreviewMobileSet(enabled) {
    enabled = enabled.enabled;
    if (enabled === enabled) {
      return false;
    } else {
      let tmp = c5;
      let closure_0 = c5;
      let someResult = null != c5;
      if (someResult) {
        const allFrames = FramesStore.getAllFrames();
        someResult = allFrames.some((applicationId) => {
          const tmp = applicationId.applicationId === closure_0 && isLaunched(applicationId) && applicationId.data.orientationLock === EmbeddedActivityOrientationLockState.EmbeddedActivityOrientationLockState.LANDSCAPE;
          return tmp;
        });
      }
      closure_7 = someResult;
    }
  },
  CONJURE_BUILDER_PREVIEW_LANDSCAPE_SET: function handleBuilderPreviewLandscapeSet(landscape) {
    landscape = landscape.landscape;
    if (closure_7 === landscape) {
      return false;
    } else {
      closure_7 = landscape;
    }
  },
  FRAME_SET_ORIENTATION_LOCK_STATE: function handleFrameSetOrientationLockState(lockState) {
    lockState = lockState.lockState;
    const frameId = lockState.frameId;
    if (lockState !== EmbeddedActivityOrientationLockState.EmbeddedActivityOrientationLockState.LANDSCAPE) {
      if (lockState !== EmbeddedActivityOrientationLockState.EmbeddedActivityOrientationLockState.PORTRAIT) {
        return false;
      }
    }
    const frame = FramesStore.getFrame(frameId);
    if (null != frame) {
      if (frame.applicationId === c5) {
        const tmp5 = lockState === EmbeddedActivityOrientationLockState.EmbeddedActivityOrientationLockState.LANDSCAPE;
        if (closure_7 === tmp5) {
          return false;
        } else {
          closure_7 = tmp5;
        }
      }
    }
    return false;
  }
};
const conjureBuilderPreviewStore = new ConjureBuilderPreviewStore(DispatcherDefault, obj);
const result = size.fileFinishedImporting("modules/conjure/preview/ConjureBuilderPreviewStore.tsx");

export default conjureBuilderPreviewStore;
