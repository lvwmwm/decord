// Module ID: 19141
// Function ID: 19142
// Name: useConjureProjectServerChange
// Dependencies: [5, 32, 19, 5113, 5425, 1071, 19142, 504, 5427, 7813, 12527, 19143, 10828, 1113, 4381, 10824, 2]
// Exports: default, isConjureStaffOnlyServer, useConjureProjectServerCandidates

// Module 19141 (useConjureProjectServerChange)
import Constants from "Constants" /* 1071 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7813 */;
import conjureChangeRows from "conjureChangeRows" /* 19143 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import GuildStore_mod from "GuildStore" /* 5113 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5425 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c4, c5;

let GuildStore = GuildStore_mod;
const GuildFeatures = Constants.GuildFeatures;
let result = size.fileFinishedImporting("modules/conjure/server_share/useConjureProjectServerChange.tsx");

export default function useConjureProjectServerChange(id) {
  let closure_9;
  let guild;
  let moving;
  let project;
  let target;
  let tmp13;
  let tmp17;
  _require = id;
  let obj = require("get initialized");
  const items = [ConjureProjectStore];
  const items1 = [id];
  const stateFromStores = obj.useStateFromStores(items, () => ConjureProjectStore.getProject(id), items1);
  _require = id;
  let obj2 = require("useConjureProjects");
  const conjureEligibleGuilds = obj2.useConjureEligibleGuilds("ConjureProjectServerChange");
  let obj3 = require("get initialized");
  const items2 = [ConjureProjectStore];
  const items3 = [id];
  const stateFromStores1 = obj3.useStateFromStores(items2, () => {
    const obj = id(first[8]);
    return obj.conjureServerProjectGuildId(ConjureProjectStore.getProject(id));
  }, items3);
  let obj4 = require("get initialized");
  const items4 = [GuildStore];
  const items5 = [stateFromStores1];
  const stateFromStores2 = obj4.useStateFromStores(items4, () => {
    GuildStore = null;
    if (null != stateFromStores1) {
      GuildStore = GuildStore.getGuild(tmp);
    }
    let hasItem = null;
    if (null != GuildStore) {
      const features = GuildStore.features;
      hasItem = features.has(found.INTERNAL_EMPLOYEE_ONLY);
    }
    return hasItem;
  }, items5);
  let obj5 = target;
  const items6 = [conjureEligibleGuilds, stateFromStores1, stateFromStores2];
  const memo = target.useMemo(() => conjureEligibleGuilds.filter((id) => {
    let tmp = id.id !== stateFromStores1;
    if (tmp) {
      let tmp4 = null == stateFromStores2;
      if (!tmp4) {
        const features = id.features;
        tmp4 = features.has(constants.INTERNAL_EMPLOYEE_ONLY) === tmp2;
      }
      tmp = tmp4;
    }
    return tmp;
  }), items6);
  moving = _slicedToArray(target.useState(() => {
    let install_scope;
    if (stateFromStores != null) {
      install_scope = stateFromStores.install_scope;
    }
    return "guild" === install_scope;
  }), 1)[0];
  const first1 = _slicedToArray(target.useState(memo), 1)[0];
  const items7 = [moving, id];
  const effect = target.useEffect(() => {
    const tmp = first;
    if (tmp) {
      const obj = ConjureActionCreators;
      const result = obj.refreshConjureInstallState(id);
    }
  }, items7);
  let tmp9 = require("conjureRemoveApp");
  let tmp10 = null;
  const useConjureRemoveTarget = tmp9.useConjureRemoveTarget;
  if (moving) {
    tmp10 = id;
  }
  const conjureRemoveTarget = useConjureRemoveTarget(tmp10);
  [tmp13, _slicedToArray] = _slicedToArray(obj5.useState(null), 2);
  target = conjureRemoveTarget;
  _slicedToArray(obj5.useState(null), 2);
  if (null != tmp13) {
    target = tmp13.target;
  }
  [GuildStore, ConjureProjectStore] = _slicedToArray(obj5.useState(null), 2);
  _slicedToArray(obj5.useState(null), 2);
  let found = first1.find((id) => id.id === GuildStore);
  if (found == null) {
    found = first1[0];
  }
  if (found == null) {
    found = null;
  }
  [tmp17, closure_9] = _slicedToArray(obj5.useState(false), 2);
  _slicedToArray(obj5.useState(false), 2);
  const tmp6Result6 = _slicedToArray(obj5.useState(null), 2);
  let closure_10 = tmp6Result6[1];
  let str;
  const first2 = tmp6Result6[0];
  if (stateFromStores != null) {
    str = stateFromStores.name;
  }
  if (str == null) {
    str = "";
  }
  const items8 = [stateFromStores, found, moving, target];
  const memo1 = obj5.useMemo(() => {
    if (null != stateFromStores) {
      if (null != found) {
        const obj = conjureChangeRows;
        if (first) {
          obj.conjureMoveRows(stateFromStores, target, found.name);
        } else {
          obj.conjureShareRows(stateFromStores, found.name);
        }
      }
      return [];
    }
  }, items8);
  const callback = obj5.useCallback((arg0) => {
    ConjureProjectStore(arg0);
    closure_10(null);
  }, []);
  const items9 = [str, found, conjureRemoveTarget, moving, stateFromStores, id];
  let obj6 = {
    appName: str,
    moving,
    guilds: first1,
    guild: found,
    pickGuild: callback,
    rows: memo1,
    pending: tmp17,
    error: first2,
    submit: obj5.useCallback(conjureRemoveTarget(function*(arg0, value) {
      let closure_0;
      let closure_1;
      let closure_2;
      let obj10;
      if (c5 === 2) {
        c5 = 3;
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
        let c3;
        try {
          let message;
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              id = tmp4;
              message = undefined;
              if (null == found) {
                c5 = 3;
                return { value: null, done: true };
              } else {
                closure_9(true);
                closure_10(null);
                const obj5 = { target: conjureRemoveTarget };
                _slicedToArray(obj5);
                const obj9 = id(moving[12]);
                const result = obj9.startConjureMoveSettling(id);
                c3 = 1;
                c4 = 2;
                c5 = 1;
                const obj6 = { value: obj10.setConjureProjectServer(id, found.id), done: false };
                obj10 = id(moving[9]);
                return obj6;
              }
            }
          } else {
            let tmp;
            if (1 === c4) {
              let stringResult;
              c3 = 0;
              tmp = moving;
              const obj4 = id(moving[12]);
              const result1 = obj4.cancelConjureMoveSettling(closure_129_0);
              message = undefined;
              if (tmp != null) {
                const body = tmp.body;
                if (body != null) {
                  message = body.message;
                }
              }
              const tmp34 = closure_129_10;
              if (typeof message === "string") {
                stringResult = message;
              } else {
                let qDjkvv;
                const intl2 = id(moving[13]).intl;
                const string = intl2.string;
                const tmp60 = tmp(moving[14]);
                if (closure_129_2) {
                  qDjkvv = tmp60.mdrXGt;
                } else {
                  qDjkvv = tmp60.qDjkvv;
                }
                stringResult = string(qDjkvv);
              }
              tmp34(stringResult);
              closure_129_4(null);
              closure_129_9(false);
              c5 = 3;
              return { value: null, done: true };
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              let yHhjsi;
              c3 = 0;
              closure_129_9(false);
              if (null != closure_129_1) {
                str = "added";
                const tmp8 = tmp(moving[15]);
                const tmp9 = closure_129_1;
                if (closure_129_2) {
                  str = "moved";
                }
                tmp8(tmp9, str);
              }
              const intl = id(moving[13]).intl;
              const formatToPlainString = intl.formatToPlainString;
              const tmp19 = tmp(moving[14]);
              if (closure_129_2) {
                yHhjsi = tmp19["B+Xtjy"];
              } else {
                yHhjsi = tmp19.yHhjsi;
              }
              const obj = { app: closure_129_11, server: closure_129_8.name };
              c5 = 3;
              const obj8 = { value: formatToPlainString(yHhjsi, obj), done: true };
              return obj8;
            }
          }
        } catch (tmp43) {
          moving = tmp43;
          if (0 === c3) {
            c5 = 3;
            throw tmp43;
          } else {
            c4 = 1;
          }
        }
      }
    }), items9)
  };
  return obj6;
};
export function isConjureStaffOnlyServer(features) {
  features = features.features;
  return features.has(GuildFeatures.INTERNAL_EMPLOYEE_ONLY);
}
export function useConjureProjectServerCandidates(arg0) {
  let closure_0;
  let stateFromStores;
  _require = arg0;
  const obj = require("useConjureProjects");
  const conjureEligibleGuilds = obj.useConjureEligibleGuilds("ConjureProjectServerChange");
  const items = [ConjureProjectStore];
  const items1 = [arg0];
  const obj2 = require("get initialized");
  stateFromStores = obj2.useStateFromStores(items, () => {
    const obj = id(first[8]);
    return obj.conjureServerProjectGuildId(ConjureProjectStore.getProject(id));
  }, items1);
  const items2 = [GuildStore];
  const items3 = [stateFromStores];
  const obj3 = require("get initialized");
  const stateFromStores1 = obj3.useStateFromStores(items2, () => {
    GuildStore = null;
    if (null != stateFromStores1) {
      GuildStore = GuildStore.getGuild(tmp);
    }
    let hasItem = null;
    if (null != GuildStore) {
      const features = GuildStore.features;
      hasItem = features.has(found.INTERNAL_EMPLOYEE_ONLY);
    }
    return hasItem;
  }, items3);
  const items4 = [conjureEligibleGuilds, stateFromStores, stateFromStores1];
  return react.useMemo(() => conjureEligibleGuilds.filter((id) => {
    let tmp = id.id !== stateFromStores1;
    if (tmp) {
      let tmp4 = null == stateFromStores2;
      if (!tmp4) {
        const features = id.features;
        tmp4 = features.has(constants.INTERNAL_EMPLOYEE_ONLY) === tmp2;
      }
      tmp = tmp4;
    }
    return tmp;
  }), items4);
}
