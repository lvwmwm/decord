// Module ID: 7814
// Function ID: 7815
// Name: ConjureTurnedOffBotPermissionsStore
// Dependencies: [109, 504, 572, 1083, 7815, 2]
// Exports: clearConjureTurnedOffBotPermissions, recordConjureBotPermissionsChange

// Module 7814 (ConjureTurnedOffBotPermissionsStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import BigFlagUtilsAll from "BigFlagUtils" /* 1083 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7815 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import size from "module_2" /* 2 */;

let closure_7;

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
let obj = { turnedOffByProjectId: {} };
const metroImportDefault = obj;
const PersistedStore = get_initializedDefault.PersistedStore;
class ConjureTurnedOffBotPermissionsStore extends PersistedStore {
  initialize(turnedOffByProjectId) {
    let tmp2;
    turnedOffByProjectId = undefined;
    if (turnedOffByProjectId != null) {
      turnedOffByProjectId = turnedOffByProjectId.turnedOffByProjectId;
    }
    if (null != turnedOffByProjectId) {
      obj = { turnedOffByProjectId: turnedOffByProjectId.turnedOffByProjectId };
      tmp2 = obj;
    } else {
      tmp2 = obj;
    }
    closure_7 = tmp2;
  }
  getState() {
    return closure_7;
  }
  getTurnedOffBotPermissions(arg0) {
    let tmp = closure_7.turnedOffByProjectId[arg0];
    if (tmp == null) {
      tmp = null;
    }
    return tmp;
  }
}
const prototype = ConjureTurnedOffBotPermissionsStore.prototype;
ConjureTurnedOffBotPermissionsStore.displayName = "ConjureTurnedOffBotPermissionsStore";
ConjureTurnedOffBotPermissionsStore.persistKey = "ConjureTurnedOffBotPermissions";
let obj2 = {
  CONJURE_BOT_PERMISSIONS_UPDATE: function handleBotPermissionsUpdate(clear) {
    let allow;
    let deny;
    let projectId;
    ({ projectId, allow, deny } = clear);
    if (clear.clear) {
      let tmp19 = closure_7.turnedOffByProjectId[projectId];
      if (tmp19 == null) {
        tmp19 = null;
      }
      let flag2 = false;
      if (tmp19 !== null) {
        const turnedOffByProjectId = closure_7.turnedOffByProjectId;
        const items = [projectId];
        closure_7 = { turnedOffByProjectId: _objectWithoutProperties(turnedOffByProjectId, items.map(_toPropertyKey)) };
        flag2 = true;
        obj = { turnedOffByProjectId: _objectWithoutProperties(turnedOffByProjectId, items.map(_toPropertyKey)) };
      }
      return flag2;
    } else {
      let str = closure_7.turnedOffByProjectId[projectId];
      const deserialize = BigFlagUtilsAll.deserialize;
      BigFlagUtilsAll;
      if (str == null) {
        str = "0";
      }
      const deserializeResult = deserialize(str);
      const remove = BigFlagUtilsAll.remove;
      BigFlagUtilsAll;
      const add = BigFlagUtilsAll.add;
      BigFlagUtilsAll;
      const deserialize2 = BigFlagUtilsAll.deserialize;
      BigFlagUtilsAll;
      if (deny == null) {
        deny = "0";
      }
      const addResult = add(deserializeResult, deserialize2(deny));
      const deserialize3 = BigFlagUtilsAll.deserialize;
      BigFlagUtilsAll;
      if (allow == null) {
        allow = "0";
      }
      const str2 = remove(addResult, deserialize3(allow));
      let str1 = null;
      const tmp2Result8 = BigFlagUtilsAll;
      if (!tmp2Result8.equals(str2, BigFlagUtilsAll.EMPTY_FLAG)) {
        str1 = str2.toString();
      }
      let tmp15 = closure_7.turnedOffByProjectId[projectId];
      if (tmp15 == null) {
        tmp15 = null;
      }
      let flag = false;
      if (tmp15 !== str1) {
        const turnedOffByProjectId2 = closure_7.turnedOffByProjectId;
        const items1 = [projectId];
        const tmp29 = _objectWithoutProperties(turnedOffByProjectId2, items1.map(_toPropertyKey));
        if (null == str1) {
          closure_7 = { turnedOffByProjectId: tmp29 };
          flag = true;
          const obj2 = { turnedOffByProjectId: tmp29 };
        } else {
          const _Object = Object;
          const items2 = [];
          const items3 = [projectId, str1];
          items2[HermesBuiltin.arraySpread(items2, Object.entries(tmp29), 0)] = items3;
          const _Object2 = Object;
          closure_7 = { turnedOffByProjectId: Object.fromEntries(items2.slice(-20)) };
          flag = true;
          const obj3 = { turnedOffByProjectId: Object.fromEntries(items2.slice(-20)) };
        }
      }
      return flag;
    }
  },
  CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE: function handleIntegrationStatusUpdate(staleBotPermissions) {
    let integrationStatus;
    let projectId;
    ({ projectId, integrationStatus } = staleBotPermissions);
    if (!staleBotPermissions.staleBotPermissions) {
      if (null != integrationStatus.pending_bot_permissions) {
        if (null == closure_7.turnedOffByProjectId[projectId]) {
          return false;
        } else {
          const obj4 = conjureBotPermissions;
          const result = obj4.conjurePendingBotPermissions(integrationStatus);
          let result1 = null;
          const tmp10 = require;
          if (null != result) {
            const tmp10Result = tmp10(7815);
            result1 = tmp10Result.conjureBotPermissionsWithin(result, tmp9);
          }
          let tmp5 = closure_7.turnedOffByProjectId[projectId];
          if (tmp5 == null) {
            tmp5 = null;
          }
          let flag = false;
          if (tmp5 !== result1) {
            const turnedOffByProjectId = closure_7.turnedOffByProjectId;
            const items = [projectId];
            const tmp17 = _objectWithoutProperties(turnedOffByProjectId, items.map(_toPropertyKey));
            if (null == result1) {
              closure_7 = { turnedOffByProjectId: tmp17 };
              flag = true;
              obj = { turnedOffByProjectId: tmp17 };
            } else {
              const _Object = Object;
              const items1 = [];
              const items2 = [projectId, result1];
              items1[HermesBuiltin.arraySpread(items1, Object.entries(tmp17), 0)] = items2;
              const _Object2 = Object;
              closure_7 = { turnedOffByProjectId: Object.fromEntries(items1.slice(-20)) };
              flag = true;
              const obj2 = { turnedOffByProjectId: Object.fromEntries(items1.slice(-20)) };
            }
          }
          return flag;
        }
      }
    }
    return false;
  },
  LOGOUT: function handleLogout() {
    let flag = 0 !== Object.keys(closure_7.turnedOffByProjectId).length;
    if (flag) {
      closure_7 = obj;
      flag = true;
    }
    return flag;
  }
};
const conjureTurnedOffBotPermissionsStore = new ConjureTurnedOffBotPermissionsStore(DispatcherDefault, obj2);
let result = size.fileFinishedImporting("modules/conjure/publish/ConjureTurnedOffBotPermissionsStore.tsx");

export default conjureTurnedOffBotPermissionsStore;
export function recordConjureBotPermissionsChange(projectId, allow) {
  obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_BOT_PERMISSIONS_UPDATE", projectId, allow: allow.allow, deny: allow.deny };
  obj.dispatch(obj2);
}
export function clearConjureTurnedOffBotPermissions(projectId) {
  obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_BOT_PERMISSIONS_UPDATE", projectId, clear: true };
  obj.dispatch(obj2);
}
