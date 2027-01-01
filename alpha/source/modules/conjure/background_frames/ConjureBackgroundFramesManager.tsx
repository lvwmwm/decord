// Module ID: 20780
// Function ID: 20781
// Name: ConjureBackgroundFramesManager
// Dependencies: [5, 5579, 1196, 5580, 7786, 12310, 12321, 2128, 5581, 12304, 2]

// Module 20780 (ConjureBackgroundFramesManager)
import FramesConstants from "FramesConstants" /* 5580 */;
import frameRunsInBackgroundDefault from "frameRunsInBackground" /* 12310 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import FramesStore from "FramesStore" /* 5579 */;
import UnsyncedUserSettingsStore from "UnsyncedUserSettingsStore" /* 1196 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7786 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let c3, map;

function demoteMainSlotFrame() {
  return obj(...arguments);
}
function handleMainFrameBackgroundChange() {
  const mainFrame = FramesStore.getMainFrame();
  if (null != mainFrame) {
    if (mainFrame.intent === FrameIntent.INLINE) {
      let id;
      if (frameRunsInBackgroundDefault(mainFrame, UnsyncedUserSettingsStore)) {
        id = mainFrame.id;
      } else if (id === mainFrame.id) {
        demoteMainSlotFrame(mainFrame.id);
      }
    }
  }
  id = null;
}
let obj = function _demoteMainSlotFrame() {
  let paths;
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_1 = tmp;
            c2 = 1;
            c3 = 1;
            const obj4 = { value: require("asyncRequire")(paths[6], paths.paths), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          const result = value.demoteStoppedMainSlotConjureFrame(closure_0);
          c3 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp11) {
        c3 = 3;
        throw tmp11;
      }
    }
  });
  return obj(...arguments);
};
function handleFrameLaunchStart() {
  return obj(...arguments);
}
obj = function _handleFrameLaunchStart() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let c0;
    let c1;
    let c2;
    let closure_1;
    let closure_0 = arg0;
    if (1 === c3) {
      if (arg0 === 1) {
        let c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj4 = { value, done: true };
        return obj4;
      } else {
        const tmp14 = type.type !== closure_130_0(closure_130_2[8]).EmbeddedSurfaceType.MAIN || closure_130_1(closure_130_2[9])(type);
        if (!tmp14) {
          c3 = 2;
          c4 = 1;
          const obj5 = { value: closure_130_0(closure_130_2[7])(closure_130_2[6], closure_130_2.paths), done: false };
          return obj5;
        }
      }
    } else if (arg0 === 1) {
      c4 = 3;
      throw value;
    } else if (arg0 === 2) {
      c4 = 3;
      obj = { value, done: true };
      return obj;
    } else {
      const result = value.closeBackgroundedConjureAppFrames(c0, c1);
    }
    await "JSON";
    ({ applicationId: c0, frameId: c1, surface: c2 } = closure_0);
    return "formatToPlainString";
  });
  return obj(...arguments);
};
const FrameIntent = FramesConstants.FrameIntent;
let c7 = null;
class ConjureBackgroundFramesManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    obj = { FRAME_LAUNCH_START: handleFrameLaunchStart };
    applyArgumentsResult.actions = obj;
    map = new Map();
    const result = map.set(FramesStore, handleMainFrameBackgroundChange);
    applyArgumentsResult.stores = result.set(UnsyncedUserSettingsStore, handleMainFrameBackgroundChange);
    return applyArgumentsResult;
  }
  _initialize() {
    const mainFrame = FramesStore.getMainFrame();
    if (null != mainFrame) {
      if (mainFrame.intent === FrameIntent.INLINE) {
        let id;
        if (frameRunsInBackgroundDefault(mainFrame, UnsyncedUserSettingsStore)) {
          id = mainFrame.id;
        } else if (id === mainFrame.id) {
          demoteMainSlotFrame(mainFrame.id);
        }
      }
    }
    id = null;
  }
  _terminate() {
    c7 = null;
  }
}
const prototype = ConjureBackgroundFramesManager.prototype;
const conjureBackgroundFramesManager = new ConjureBackgroundFramesManager();
let result = size.fileFinishedImporting("modules/conjure/background_frames/ConjureBackgroundFramesManager.tsx");

export default conjureBackgroundFramesManager;
