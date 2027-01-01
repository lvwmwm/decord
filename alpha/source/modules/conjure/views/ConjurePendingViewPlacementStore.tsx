// Module ID: 11159
// Function ID: 11160
// Name: ConjurePendingViewPlacementStore
// Dependencies: [109, 504, 11061, 11160, 572, 2]

// Module 11159 (ConjurePendingViewPlacementStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 11061 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import size from "module_2" /* 2 */;

function _toPropertyKey(obj) {
  let StringResult = obj;
  if (typeof obj === "object") {
    StringResult = obj;
    if (StringResult) {
      const _Symbol = Symbol;
      if (undefined !== obj[Symbol.toPrimitive]) {
        const callResult = obj[Symbol.toPrimitive].call(obj, "string");
        StringResult = callResult;
        if (typeof callResult === "object") {
          const _TypeError = TypeError;
          const self = this;
          const self2 = this;
          const typeError = new TypeError("@@toPrimitive must return a primitive value.");
          throw typeError;
        }
      } else {
        const _String = String;
        StringResult = String(obj);
      }
    }
  }
  let text = StringResult;
  if (typeof StringResult !== "symbol") {
    text = `${tmp}`;
  }
  return text;
}
let obj = { byProject: {} };
let obj3 = obj;
let closure_6 = {};
const PersistedStore = get_initializedDefault.PersistedStore;
class ConjurePendingViewPlacementStore extends PersistedStore {
  initialize() {
    closure_6 = {};
  }
  getState() {
    return obj3;
  }
  getPending(arg0) {
    let tmp = obj3.byProject[arg0];
    if (tmp == null) {
      tmp = null;
    }
    return tmp;
  }
}
const prototype = ConjurePendingViewPlacementStore.prototype;
ConjurePendingViewPlacementStore.displayName = "ConjurePendingViewPlacementStore";
ConjurePendingViewPlacementStore.persistKey = "ConjurePendingViewPlacement";
let obj2 = {
  CONJURE_PENDING_VIEW_PLACEMENT_SET: function handleSet(arg0) {
    let baseRequestedAppLauncher;
    let placement;
    let projectId;
    ({ projectId, placement, baseRequestedAppLauncher } = arg0);
    if (null == placement) {
      delete closure_6[projectId];
      let flag2 = false;
      if (null != obj3.byProject[projectId]) {
        const byProject = obj3.byProject;
        const items = [projectId];
        obj3 = { byProject: _objectWithoutProperties(byProject, items.map(_toPropertyKey)) };
        flag2 = true;
        const obj2 = { byProject: _objectWithoutProperties(byProject, items.map(_toPropertyKey)) };
      }
      return flag2;
    } else {
      const tmp12 = closure_6;
      if (baseRequestedAppLauncher == null) {
        baseRequestedAppLauncher = null;
      }
      tmp12[projectId] = baseRequestedAppLauncher;
      let activity;
      if (obj3.byProject[projectId] != null) {
        activity = tmp2.activity;
      }
      let flag = activity !== placement.activity || tmp2.voiceChannel !== placement.voiceChannel;
      if (flag) {
        obj = { byProject: obj3 };
        obj3 = {};
        const merged = Object.assign(obj3.byProject);
        obj3[projectId] = placement;
        obj3 = obj;
        flag = true;
      }
      return flag;
    }
  },
  CONJURE_PROJECT_PUBLISH_STATUS_UPDATE: function handlePublishStatus(arg0) {
    let projectId;
    let views;
    const f134529 = (id) => id.id === voiceChannel;
    ({ projectId, views } = arg0);
    if (null != obj3.byProject[projectId]) {
      if (null != views) {
        const activity = tmp2.activity;
        let tmp3 = null != activity;
        if (tmp3) {
          const views2 = views.views;
          tmp3 = !views2.some(f134529);
        }
        if (!tmp3) {
          const voiceChannel = tmp2.voiceChannel;
          let tmp4 = null != voiceChannel;
          if (tmp4) {
            const views3 = views.views;
            tmp4 = !views3.some(f134529);
          }
          if (!tmp4) {
            if (null != views.requestedAppLauncher) {
              let tmp14 = closure_6[projectId];
              if (tmp14 == null) {
                tmp14 = null;
              }
              let tmp15 = views.requestedAppLauncher !== tmp14;
              if (tmp15) {
                delete closure_6[projectId];
                let flag2 = false;
                if (null != obj3.byProject[projectId]) {
                  const byProject2 = obj3.byProject;
                  const items = [projectId];
                  obj3 = { byProject: _objectWithoutProperties(byProject2, items.map(_toPropertyKey)) };
                  flag2 = true;
                  obj = { byProject: _objectWithoutProperties(byProject2, items.map(_toPropertyKey)) };
                }
                tmp15 = flag2;
              }
              return tmp15;
            } else {
              const obj5 = ConjurePublishTypes;
              let isConjureLiveResult = obj5.isConjureLive(tmp);
              const tmp26 = require;
              if (isConjureLiveResult) {
                const tmp26Result = tmp26(11160);
                const result = tmp26Result.conjurePendingViewPlacementDiffers(views, tmp2);
                let tmp6 = !result;
                if (tmp6) {
                  delete closure_6[projectId];
                  let flag = false;
                  if (null != obj3.byProject[projectId]) {
                    const byProject = obj3.byProject;
                    const items1 = [projectId];
                    obj3 = { byProject: _objectWithoutProperties(byProject, items1.map(_toPropertyKey)) };
                    flag = true;
                    const obj2 = { byProject: _objectWithoutProperties(byProject, items1.map(_toPropertyKey)) };
                  }
                  tmp6 = flag;
                }
                isConjureLiveResult = tmp6;
              }
              return isConjureLiveResult;
            }
          }
        }
        delete closure_6[projectId];
        let flag3 = false;
        if (null != obj3.byProject[projectId]) {
          const byProject3 = obj3.byProject;
          const items2 = [projectId];
          obj3 = { byProject: _objectWithoutProperties(byProject3, items2.map(_toPropertyKey)) };
          flag3 = true;
        }
        return flag3;
      }
    }
    return false;
  }
};
const conjurePendingViewPlacementStore = new ConjurePendingViewPlacementStore(DispatcherDefault, obj2);
let result = size.fileFinishedImporting("modules/conjure/views/ConjurePendingViewPlacementStore.tsx");

export default conjurePendingViewPlacementStore;
