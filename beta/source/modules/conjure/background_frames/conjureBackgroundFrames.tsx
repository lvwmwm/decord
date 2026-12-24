// Module ID: 19899
// Function ID: 19900
// Name: conjureBackgroundFrames
// Dependencies: [19, 5577, 5248, 5550, 5578, 19900, 19902, 10104, 16846, 5579, 8021, 7998, 11322, 5585, 2]
// Exports: default, returnToConjureFrameSurface

// Module 19899 (conjureBackgroundFrames)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5579 */;
import getChannelIdForEmbeddedSurfaceDefault from "getChannelIdForEmbeddedSurface" /* 5585 */;
import leaveFrame from "leaveFrame" /* 8021 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 10104 */;
import openConjureProjectInBuilderDefault from "openConjureProjectInBuilder" /* 11322 */;
import validateConjureAppFrame from "validateConjureAppFrame" /* 16846 */;
import conjureBackgroundFramePlatformDefault from "conjureBackgroundFramePlatform" /* 19902 */;
import react from "react" /* 19 */;
import FramesStore from "FramesStore" /* 5577 */;
import ChannelStore from "ChannelStore" /* 5248 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5550 */;
import FramesConstants from "FramesConstants" /* 5578 */;
import size from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
let tmp;
const conjureBackgroundFrameRules = tmp(19900);
function isRunningInBackground(surface) {
  let tmp3 = surface.surface.type !== EmbeddedSurfaceType.EmbeddedSurfaceType.OVERLAY;
  if (tmp3) {
    const tmpResult = conjureBackgroundFrameRules;
    tmp3 = !tmpResult.isBuilderPreviewFrame(surface);
  }
  if (tmp3) {
    const obj2 = conjureBackgroundFramePlatformDefault;
    tmp3 = !obj2.isInHostWindow(surface);
  }
  if (tmp3) {
    let tmp10;
    const mainFrame = FramesStore.getMainFrame();
    let id;
    if (mainFrame != null) {
      id = mainFrame.id;
    }
    if (id === surface.id) {
      const obj4 = conjureBackgroundFramePlatformDefault;
      let isPictureInPictureResult = !obj4.isActivityPopoutOpen();
      obj4.isActivityPopoutOpen();
      const tmp11 = importDefault;
      if (isPictureInPictureResult) {
        const tmp11Result = tmp11(19902);
        isPictureInPictureResult = tmp11Result.isPictureInPicture(surface);
      }
      tmp10 = isPictureInPictureResult;
    } else {
      const obj3 = conjureBackgroundFramePlatformDefault;
      tmp10 = !obj3.isOnScreen(surface.id);
    }
    tmp3 = tmp10;
  }
  return tmp3;
}
function closeBackgroundedConjureAppFrames(c0, c1) {
  const obj = validateConjureAppFrame;
  if (obj.isConjureApplication(c0)) {
    const allFrames = FramesStore.getAllFrames();
    const iter = allFrames[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp7 = nextResult;
      let tmp8 = nextResult.applicationId === c0;
      if (tmp8) {
        tmp8 = tmp7.id !== c1;
      }
      if (tmp8) {
        tmp8 = isRunningInBackground(tmp7);
      }
      if (tmp8) {
        let obj2 = leaveFrame;
        let leaveFrameResult = obj2.leaveFrame(tmp7.id);
      }
      continue;
    }
  }
}
({ FrameIntent: metroImportDefault, makeFrameId: metroImportAll } = FramesConstants);
let result = size.fileFinishedImporting("modules/conjure/background_frames/conjureBackgroundFrames.tsx");

export default function useConjureFrameHandoff(arg0, arg1) {
  let closure_0 = arg0;
  let tmp = null;
  if (null != arg1) {
    tmp = closure_8(arg0, arg1);
  }
  let closure_1 = tmp;
  const items = [arg0, tmp];
  const effect = react.useEffect(() => {
    const tmp = closure_1;
    if (null != closure_1) {
      closeBackgroundedConjureAppFrames(closure_0, tmp);
      frame = FramesStore.getFrame(tmp);
      const obj = FramesStore;
      if (null != frame) {
        let obj6 = conjureBackgroundFramePlatformDefault;
        if (!obj6.isActivityPopoutOpen()) {
          const mainFrame = obj.getMainFrame();
          let id;
          if (mainFrame != null) {
            id = mainFrame.id;
          }
          if (frame.intent === metroImportDefault.MAIN) {
            if (id !== tmp) {
              const tmp15Result = FramesActionCreatorsDefault;
              tmp15Result.promoteFrame(tmp);
            }
            const tmp15Result3 = FramesActionCreatorsDefault;
            let result = tmp15Result3.resetFrameLayoutModes(tmp);
          } else {
            let isConjureApplicationResult = tmp8;
            if (isConjureApplicationResult) {
              let obj2 = validateConjureAppFrame;
              isConjureApplicationResult = obj2.isConjureApplication(frame.applicationId);
            }
            if (isConjureApplicationResult) {
              const tmp15Result4 = FramesActionCreatorsDefault;
              tmp15Result4.clearMainFrameSlot();
            }
          }
        }
      }
      return () => {
        frame = frame.getFrame(closure_1_1);
        if (null != frame) {
          const obj8 = closure_0(dependencyMap[5]);
          let result = obj8.shouldRunInBackgroundOnRelease(frame);
          const tmp14 = closure_0;
          if (result) {
            const tmp14Result = tmp14(dependencyMap[5]);
            result = !tmp14Result.isBuilderPreviewFrame(frame);
          }
          if (result) {
            const obj2 = closure_1(dependencyMap[6]);
            result = !obj2.hasOwnPictureInPicture(frame);
          }
          if (result) {
            const obj3 = closure_1(dependencyMap[6]);
            result = !obj3.isInHostWindow(frame);
          }
          if (result) {
            const obj4 = closure_1(dependencyMap[6]);
            result = !obj4.isActivityPopoutOpen();
          }
          const intent = frame.intent;
          if (result) {
            if (intent === constants.INLINE) {
              const obj6 = closure_1(dependencyMap[7]);
              obj6.promoteFrame(closure_1_1);
            }
            const obj7 = closure_1(dependencyMap[6]);
            const result1 = obj7.enterPictureInPicture(tmp);
          } else if (intent === constants.MAIN) {
            const obj5 = closure_1(dependencyMap[7]);
            obj5.demoteMainFrame(closure_1_1);
          }
        }
      };
    }
  }, items);
};
export { closeBackgroundedConjureAppFrames };
export function returnToConjureFrameSurface(frame) {
  if (frame.intent === metroImportDefault.INLINE) {
    const obj3 = validateConjureAppFrame;
    const tmp11 = require;
    if (obj3.isConjureApplication(frame.applicationId)) {
      const tmp11Result = tmp11(7998);
      if (tmp11Result.isConjurePreviewSurface(frame.surface)) {
        const result = ConjureProjectStore.findProjectByApplicationId(frame.applicationId);
        const tmp9 = null != result && openConjureProjectInBuilderDefault(result);
        return tmp9;
      } else {
        const channel = ChannelStore.getChannel(getChannelIdForEmbeddedSurfaceDefault(frame.surface));
        let openSurfaceChannelResult = null != channel;
        const tmp2 = importDefault;
        if (openSurfaceChannelResult) {
          const tmp2Result = tmp2(19902);
          openSurfaceChannelResult = tmp2Result.openSurfaceChannel(frame.surface, channel);
        }
        return openSurfaceChannelResult;
      }
    }
  }
  return false;
}
