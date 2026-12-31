// Module ID: 12306
// Function ID: 12307
// Name: FramePoolManager
// Dependencies: [12307, 12309, 12308, 8039, 2]

// Module 12306 (FramePoolManager)
import leaveFrame from "leaveFrame" /* 8039 */;
import AbstractFramePoolManager2 from "AbstractFramePoolManager" /* 12307 */;
import FrameStackLevel from "FrameStackLevel" /* 12308 */;
import FramePoolActionCreators from "FramePoolActionCreators" /* 12309 */;
import size from "module_2" /* 2 */;

const AbstractFramePoolManager = AbstractFramePoolManager2;

let tmp2;
class FramePoolManager extends AbstractFramePoolManager {
  constructor() {
    const obj = { maxBackgrounded: 1, timeoutMs: AbstractFramePoolManager2.FRAME_POOL_BACKGROUND_TIMEOUT_MS };
    const tmp2 = new tmp(obj, require, new.target, tmp);
    tmp2.poolNodeTag = 0;
    tmp2.loadedWebViewKeys = new Map();
    new Map();
    return tmp2;
  }
  setPoolNodeTag(poolNodeTag) {
    const self = this;
    if (this.poolNodeTag !== poolNodeTag) {
      self.poolNodeTag = poolNodeTag;
      self.emitChange();
    }
  }
  getPoolNodeTag() {
    return this.poolNodeTag;
  }
  setWebViewLoaded(id, iframeId) {
    const self = this;
    const loadedWebViewKeys = this.loadedWebViewKeys;
    if (loadedWebViewKeys.get(id) !== iframeId) {
      const loadedWebViewKeys2 = self.loadedWebViewKeys;
      const result = loadedWebViewKeys2.set(id, iframeId);
      self.emitChange();
    }
  }
  isWebViewLoaded(frameId, frameEntry) {
    const loadedWebViewKeys = this.loadedWebViewKeys;
    return loadedWebViewKeys.get(frameId) === frameEntry;
  }
  removeFrameEntry(frameId) {
    const loadedWebViewKeys = this.loadedWebViewKeys;
    loadedWebViewKeys.delete(frameId);
    super.removeFrameEntry(frameId);
    const obj = FramePoolActionCreators;
    const result = obj.updateFramePoolVisibility(frameId, "unpooled");
  }
  place(id, target, level) {
    this.publishVisibility(id, level);
  }
  onWinningTargetStateChange(id, level) {
    this.publishVisibility(id, level);
  }
  publishVisibility(id, level) {
    let tmp3 = level === FrameStackLevel.FrameStackLevel.Backstage;
    if (tmp3) {
      const self = this;
      const winningTargetState = this.getWinningTargetState(id);
      let allowBackgroundAudio;
      if (winningTargetState != null) {
        allowBackgroundAudio = winningTargetState.allowBackgroundAudio;
      }
      tmp3 = true === allowBackgroundAudio;
    }
    const updateFramePoolVisibility = FramePoolActionCreators.updateFramePoolVisibility;
    let str = "hidden";
    FramePoolActionCreators;
    if (level !== FrameStackLevel.FrameStackLevel.Backstage) {
      str = "visible";
    }
    const result = updateFramePoolVisibility(id, str, tmp3);
  }
  unplace(id) {
    const obj = FramePoolActionCreators;
    const result = obj.updateFramePoolVisibility(id, "hidden");
  }
}
const prototype = FramePoolManager.prototype;
function destroyFrame(id) {
  const obj = leaveFrame;
  obj.leaveFrame(id);
}
prototype["destroyFrame"] = destroyFrame;
let obj = { maxBackgrounded: 1, timeoutMs: AbstractFramePoolManager2.FRAME_POOL_BACKGROUND_TIMEOUT_MS };
const destroyFrame1 = new destroyFrame(obj, tmp2, tmp, "destroyFrame", FramePoolManager, destroyFrame, this, globalThis);
destroyFrame1.poolNodeTag = 0;
const map = new Map();
destroyFrame1.loadedWebViewKeys = map;
let result = size.fileFinishedImporting("modules/frames/native/FramePoolManager.tsx");

export default destroyFrame1;
