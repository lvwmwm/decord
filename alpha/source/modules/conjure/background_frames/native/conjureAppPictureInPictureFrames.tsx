// Module ID: 12314
// Function ID: 12315
// Name: conjureAppPictureInPictureFrames
// Dependencies: [2174, 5579, 1196, 5552, 5580, 12313, 12310, 504, 12315, 6117, 1114, 4499, 10110, 2]
// Exports: enterConjureAppPictureInPicture, exitConjureAppPictureInPicture, getFloatableFrames, getStrandedFloatingFrames, useConjureAppPictureInPictureFrameIds

// Module 12314 (conjureAppPictureInPictureFrames)
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6117 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 10110 */;
import isConjureAppChannelFrameDefault from "isConjureAppChannelFrame" /* 12313 */;
import closeFrameDefault from "closeFrame" /* 12315 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import FramesStore from "FramesStore" /* 5579 */;
import UnsyncedUserSettingsStore from "UnsyncedUserSettingsStore" /* 1196 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import size from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
let tmp;
const frameRunsInBackgroundDefault = tmp(12310);
const f106026 = (id) => id.id;
function canFloat(frame) {
  let tmp3 = isConjureAppChannelFrameDefault(frame);
  if (tmp3) {
    tmp3 = frameRunsInBackgroundDefault(frame, UnsyncedUserSettingsStore);
  }
  if (tmp3) {
    const mainFrame = FramesStore.getMainFrame();
    let id;
    if (mainFrame != null) {
      id = mainFrame.id;
    }
    tmp3 = id !== frame.id;
  }
  return tmp3;
}
function isConjureAppPictureInPictureFrame(frame) {
  let tmp3 = isConjureAppChannelFrameDefault(frame);
  if (tmp3) {
    tmp3 = frameRunsInBackgroundDefault(frame, UnsyncedUserSettingsStore);
  }
  if (tmp3) {
    const mainFrame = FramesStore.getMainFrame();
    let id;
    if (mainFrame != null) {
      id = mainFrame.id;
    }
    tmp3 = id !== frame.id;
  }
  if (tmp3) {
    const tmp10 = metroRequire(frame);
    let layoutMode;
    if (tmp10 != null) {
      layoutMode = tmp10.data.layoutMode;
    }
    tmp3 = layoutMode === metroImportDefault.PIP;
  }
  return tmp3;
}
function getConjureAppPictureInPictureFrameIds() {
  const allFrames = FramesStore.getAllFrames();
  const found = allFrames.filter(isConjureAppPictureInPictureFrame);
  return found.map(f106026);
}
function closeToMakeRoom(arg0) {
  let intl;
  let obj2;
  const frame = FramesStore.getFrame(arg0);
  let applicationId;
  if (frame != null) {
    applicationId = frame.applicationId;
  }
  let tmp3 = null;
  if (null != applicationId) {
    const application = ApplicationStore.getApplication(applicationId);
    let name;
    if (application != null) {
      name = application.name;
    }
    tmp3 = name;
  }
  closeFrameDefault(arg0);
  if (null != tmp3) {
    const obj = { text: intl.formatToPlainString(_modDef4499.jmMirO, obj2) };
    const open = ToastActionCreatorsDefault.open;
    ToastActionCreatorsDefault;
    intl = intl2.intl;
    obj2 = { appName: tmp3 };
    open("CONJURE_APP_PIP_CLOSED_TO_MAKE_ROOM", obj);
  }
}
({ asLaunched: metroRequire, FrameLayoutModes: metroImportDefault } = FramesConstants);
const items = [FramesStore, UnsyncedUserSettingsStore, ApplicationStore, ConjureProjectStore];
let result = size.fileFinishedImporting("modules/conjure/background_frames/native/conjureAppPictureInPictureFrames.tsx");

export const MAX_FLOATING_APPS = 2;
export const FLOATING_APP_STORES = items;
export { canFloat };
export function getFloatableFrames() {
  const allFrames = FramesStore.getAllFrames();
  return allFrames.filter(canFloat);
}
export function getStrandedFloatingFrames() {
  const allFrames = FramesStore.getAllFrames();
  return allFrames.filter((id) => {
    let tmp3 = isConjureAppChannelFrameDefault(id);
    if (tmp3) {
      const tmp5 = closure_1_6(id);
      let layoutMode;
      if (tmp5 != null) {
        layoutMode = tmp5.data.layoutMode;
      }
      tmp3 = layoutMode === constants.PIP;
    }
    if (tmp3) {
      let tmp9 = tmp(tmp2[5])(id) && tmp(tmp2[6])(id, UnsyncedUserSettingsStore);
      if (tmp9) {
        mainFrame = mainFrame.getMainFrame();
        id = undefined;
        if (mainFrame != null) {
          id = mainFrame.id;
        }
        tmp9 = id !== id.id;
      }
      tmp3 = !tmp9;
    }
    return tmp3;
  });
}
export { isConjureAppPictureInPictureFrame };
export { getConjureAppPictureInPictureFrameIds };
export function useConjureAppPictureInPictureFrameIds() {
  const obj = get_initialized;
  return obj.useStateFromStoresArray(items, getConjureAppPictureInPictureFrameIds);
}
export function enterConjureAppPictureInPicture(id) {
  const frame = FramesStore.getFrame(id);
  if (null != frame) {
    let tmp3 = isConjureAppChannelFrameDefault(frame) && tmp20(12310)(frame, UnsyncedUserSettingsStore);
    if (tmp3) {
      const mainFrame = obj.getMainFrame();
      id = undefined;
      if (mainFrame != null) {
        id = mainFrame.id;
      }
      tmp3 = id !== frame.id;
    }
    if (tmp3) {
      let tmp6 = tmp20(12313)(frame) && tmp20(12310)(frame, UnsyncedUserSettingsStore);
      if (tmp6) {
        const mainFrame1 = obj.getMainFrame();
        let id1;
        if (mainFrame1 != null) {
          id1 = mainFrame1.id;
        }
        tmp6 = id1 !== frame.id;
      }
      if (tmp6) {
        const tmp11 = metroRequire(frame);
        let layoutMode;
        if (tmp11 != null) {
          layoutMode = tmp11.data.layoutMode;
        }
        tmp6 = layoutMode === metroImportDefault.PIP;
      }
      if (!tmp6) {
        const allFrames = obj.getAllFrames();
        const found = allFrames.filter(isConjureAppPictureInPictureFrame);
        const mapped = found.map(f106026);
        const _Math = Math;
        const substr = mapped.slice(0, Math.max(0, mapped.length - 2 + 1));
        const item = substr.forEach(closeToMakeRoom);
        const obj2 = { frameId: id, layoutMode: metroImportDefault.PIP };
        const tmp20Result = FramesActionCreatorsDefault;
        const result = tmp20Result.updateFrameLayoutMode(obj2);
      }
    }
  }
}
export function exitConjureAppPictureInPicture(id) {
  const tmp = metroRequire(FramesStore.getFrame(id));
  let layoutMode;
  if (tmp != null) {
    layoutMode = tmp.data.layoutMode;
  }
  if (layoutMode === metroImportDefault.PIP) {
    const obj2 = { frameId: id, layoutMode: tmp3.FOCUSED };
    const obj = FramesActionCreatorsDefault;
    const result = obj.updateFrameLayoutMode(obj2);
  }
}
