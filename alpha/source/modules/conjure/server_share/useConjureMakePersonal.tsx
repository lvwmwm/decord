// Module ID: 19411
// Function ID: 19412
// Name: useConjureMakePersonal
// Dependencies: [5, 32, 19, 5425, 7825, 7813, 12527, 504, 19143, 10828, 1113, 4381, 10824, 2]
// Exports: default

// Module 19411 (useConjureMakePersonal)
import ConjureActionCreators from "ConjureActionCreators" /* 7813 */;
import conjureChangeRows from "conjureChangeRows" /* 19143 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5425 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7825 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c2, c3, c4, dependencyMap, user;

let result = size.fileFinishedImporting("modules/conjure/server_share/useConjureMakePersonal.tsx");

export default function useConjureMakePersonal(id) {
  let callback;
  let closure_2;
  let hasPreviewBuild;
  let result;
  let stateFromStores;
  let target;
  let tmp11;
  let tmp15;
  _require = id;
  let obj = react;
  const tmp = stateFromStores(react.useState(false), 2);
  let closure_1 = tmp[1];
  const first = tmp[0];
  const tmp3 = stateFromStores(react.useState(null), 2);
  dependencyMap = tmp3[1];
  const items = [id.id];
  const first1 = tmp3[0];
  const effect = react.useEffect(() => {
    const obj = ConjureActionCreators;
    return obj.refreshConjureInstallState(user.id);
  }, items);
  let obj2 = require("conjureRemoveApp");
  const conjureRemoveTarget = obj2.useConjureRemoveTarget(id.id);
  let obj3 = require("get initialized");
  const items1 = [target, hasPreviewBuild];
  const items2 = [, , ];
  ({ id: arr3[0], preview_supported_surfaces: arr3[1], supported_surfaces: arr3[2] } = id);
  stateFromStores = obj3.useStateFromStores(items1, () => {
    const publishStatus = ConjurePublishStatusStore.getPublishStatus(user.id);
    let publishState;
    if (publishStatus != null) {
      publishState = publishStatus.publishState;
    }
    let tmp4 = "nothing_built" !== publishState && "live_auto_synced" !== publishState;
    if (tmp4) {
      let tmp5 = null != publishState;
      if (!tmp5) {
        const integrationStatus = ConjureProjectStore.getIntegrationStatus(tmp.id);
        let preview_ready;
        if (integrationStatus != null) {
          preview_ready = integrationStatus.preview_ready;
        }
        let tmp9 = true === preview_ready;
        if (!tmp9) {
          const prop = tmp.preview_supported_surfaces;
          let num;
          if (prop != null) {
            num = prop.length;
          }
          if (num == null) {
            num = 0;
          }
          tmp9 = num > 0;
        }
        if (!tmp9) {
          const supported_surfaces = tmp.supported_surfaces;
          let num3;
          if (supported_surfaces != null) {
            num3 = supported_surfaces.length;
          }
          if (num3 == null) {
            num3 = 0;
          }
          tmp9 = num3 > 0;
        }
        tmp5 = tmp9;
      }
      tmp4 = tmp5;
    }
    return tmp4;
  }, items2);
  const tmp10 = stateFromStores(react.useState(null), 2);
  [tmp11, react] = tmp10;
  target = conjureRemoveTarget;
  const tmp6 = _require;
  if (null != tmp11) {
    target = tmp11.target;
  }
  hasPreviewBuild = stateFromStores;
  if (null != tmp11) {
    hasPreviewBuild = tmp11.hasPreviewBuild;
  }
  let appName;
  if (target != null) {
    appName = target.appName;
  }
  if (appName == null) {
    appName = id.name;
  }
  const items3 = [id, target, hasPreviewBuild];
  const memo = obj.useMemo(() => {
    const obj = conjureChangeRows;
    return obj.conjureMakePersonalRows(user, target, hasPreviewBuild);
  }, items3);
  const items4 = [appName, stateFromStores, conjureRemoveTarget, id];
  let obj4 = { appName, rows: memo, destructive: tmp15, keptChannels: result, pending: first, error: first1, submit: callback };
  tmp15 = null != target;
  callback = obj.useCallback(conjureRemoveTarget(function*(arg0, value) {
    let closure_0;
    let integrationStatus;
    let obj10;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            user = undefined;
            tmp(true);
            closure_2(null);
            const obj5 = { target: conjureRemoveTarget, hasPreviewBuild: stateFromStores };
            react(obj5);
            const obj9 = user(c2[9]);
            const result = obj9.startConjureMoveSettling(user.id);
            c2 = 1;
            c3 = 2;
            c4 = 1;
            const obj6 = { value: obj10.makeConjureProjectPersonal(user.id), done: false };
            obj10 = user(c2[5]);
            return obj6;
          }
        } else if (1 === c3) {
          c2 = 0;
          const obj4 = user(c2[9]);
          const result1 = obj4.cancelConjureMoveSettling(closure_129_0.id);
          const intl2 = user(c2[10]).intl;
          closure_129_2(intl2.string(tmp(c2[11])["d+wTRF"]));
          closure_129_5(null);
          closure_129_1(false);
          c4 = 3;
          return { value: null, done: true };
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 0;
          c4 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          let TWYUzf;
          c2 = 0;
          closure_129_1(false);
          tmp(c2[12])(closure_129_0, "removed");
          integrationStatus = integrationStatus.getIntegrationStatus(closure_129_0.id);
          let prop;
          if (integrationStatus != null) {
            prop = integrationStatus.owner_authorization_revoked;
          }
          user = true === prop;
          const intl = user(c2[10]).intl;
          const formatToPlainString = intl.formatToPlainString;
          const tmp14 = tmp(c2[11]);
          if (user) {
            TWYUzf = tmp14.tOu7uv;
          } else {
            TWYUzf = tmp14.TWYUzf;
          }
          const obj = { app: closure_129_8 };
          c4 = 3;
          const obj8 = { value: formatToPlainString(TWYUzf, obj), done: true };
          return obj8;
        }
      } catch (tmp32) {
        if (0 === c2) {
          c4 = 3;
          throw tmp32;
        } else {
          c3 = 1;
        }
      }
    }
  }), items4);
  if (!tmp15) {
    tmp15 = hasPreviewBuild;
  }
  result = null;
  if (null != target) {
    const tmp6Result = tmp6(12527);
    result = tmp6Result.conjureRemoveAppKeptChannels(target);
  }
  return obj4;
};
