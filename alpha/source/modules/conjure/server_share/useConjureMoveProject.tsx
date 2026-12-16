// Module ID: 19270
// Function ID: 19271
// Name: useConjureMoveProject
// Dependencies: [5, 32, 19, 5489, 1114, 4451, 504, 19271, 10941, 7884, 19274, 10937, 2]
// Exports: default

// Module 19270 (useConjureMoveProject)
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5489 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c5;

function setMoveInFlight(arg0, arg1) {
  let flag = arg2;
  if (arg2 === undefined) {
    flag = false;
  }
  if (null == arg1) {
    map.delete(arg0);
  } else {
    const result = map.set(arg0, arg1);
  }
  if (flag) {
    let num = map1.get(arg0);
    if (num == null) {
      num = 0;
    }
    const result1 = set(arg0, num + 1);
  }
  const items = [...set];
  for (const item10026 of items) {
    let item10026Result = item10026();
    continue;
  }
}
function subscribeToMoves(arg0) {
  let closure_0 = arg0;
  set.add(arg0);
  return () => set.delete(closure_0);
}
let _asyncToGenerator = _asyncToGenerator_mod;
const personal = "personal";
const map = new Map();
const map1 = new Map();
const map2 = new Map();
const set = new Set();
let result = size.fileFinishedImporting("modules/conjure/server_share/useConjureMoveProject.tsx");

export default function useConjureMoveProject(arg0) {
  let callback1;
  let closure_0;
  let conjureProjectServerCandidates;
  let first1;
  let fromServer;
  let guilds;
  let tmp27Result;
  let tmp9;
  _require = arg0;
  let tmp = _require;
  let tmp2 = conjureProjectServerCandidates;
  let obj = require("get initialized");
  const items = [first1];
  const items1 = [arg0];
  let stateFromStores = obj.useStateFromStores(items, () => ConjureProjectStore.getProject(closure_0), items1);
  if (stateFromStores == null) {
    stateFromStores = null;
  }
  const tmpResult = tmp(tmp2[7]);
  conjureProjectServerCandidates = tmpResult.useConjureProjectServerCandidates(arg0);
  let obj3 = guilds;
  let tmp5 = subscribeToMoves;
  const syncExternalStore = guilds.useSyncExternalStore(subscribeToMoves, () => {
    let value = map.get(closure_0);
    if (value == null) {
      value = null;
    }
    return value;
  });
  let tmp7 = fromServer;
  let tmp8 = fromServer(guilds.useState(null), 2);
  [tmp9, _asyncToGenerator] = tmp8;
  const syncExternalStore1 = guilds.useSyncExternalStore(subscribeToMoves, () => {
    let num = map1.get(closure_0);
    if (num == null) {
      num = 0;
    }
    return num;
  });
  let install_scope;
  const first = fromServer(guilds.useState(syncExternalStore1), 1)[0];
  const useMemo = guilds.useMemo;
  if (stateFromStores != null) {
    install_scope = stateFromStores.install_scope;
  }
  const items2 = [install_scope, conjureProjectServerCandidates];
  let tmp14 = syncExternalStore;
  const memo = useMemo(() => {
    let install_scope;
    if (stateFromStores != null) {
      install_scope = stateFromStores.install_scope;
    }
    return { fromServer: "guild" === install_scope, guilds: conjureProjectServerCandidates };
  }, items2);
  if (syncExternalStore == null) {
    tmp14 = tmp9;
  }
  if (tmp14 == null) {
    tmp14 = memo;
  }
  fromServer = tmp14.fromServer;
  guilds = tmp14.guilds;
  const tmp7Result = tmp7(obj3.useState(null), 2);
  first1 = tmp7Result[0];
  let closure_7 = tmp7Result[1];
  const syncExternalStore2 = obj3.useSyncExternalStore(tmp5, () => {
    let value = map2.get(closure_0);
    if (value == null) {
      value = null;
    }
    return value;
  });
  const tmp7Result2 = tmp7(obj3.useState(syncExternalStore2), 2);
  let closure_8 = tmp7Result2[1];
  let tmp19 = null;
  if (syncExternalStore2 !== tmp7Result2[0]) {
    let message;
    if (syncExternalStore2 != null) {
      message = syncExternalStore2.message;
    }
    if (message == null) {
      message = null;
    }
    tmp19 = message;
  }
  let someResult = fromServer;
  const tmp21 = closure_7;
  if (first1 !== closure_7) {
    someResult = guilds.some((id) => id.id === first1);
  }
  let tmp23 = null;
  if (someResult) {
    tmp23 = first1;
  }
  first1 = tmp23;
  const items3 = [arg0];
  const callback = obj3.useCallback((arg0) => {
    closure_7(arg0);
    let value = map2.get(closure_0);
    const tmp2 = closure_8;
    if (value == null) {
      value = null;
    }
    tmp2(value);
  }, items3);
  const items4 = [tmp23, fromServer, guilds, stateFromStores, arg0];
  let obj2 = { project: stateFromStores, fromServer, guilds, destination: tmp23, pickDestination: callback, hint: tmp27Result, pending: null != syncExternalStore, error: tmp19, movedElsewhere: null == tmp9 && syncExternalStore1 !== first, submit: callback1 };
  callback1 = obj3.useCallback(_asyncToGenerator(async (arg0, value) => {
    let closure_1;
    let closure_2;
    let closure_3;
    let integrationStatus;
    let intl;
    let obj12;
    let obj14;
    let obj16;
    let tmp3;
    function setMoveFailed(arg0, message) {
      const obj = { message };
      const result = closure_1_10.set(arg0, obj);
      closure_1_12(arg0, null);
    }
    function moveFailure(status, arg1) {
      let tmp = arg1;
      if (tmp) {
        status = undefined;
        if (status != null) {
          status = status.status;
        }
        tmp = 403 === status;
      }
      const intl = _null(closure_1_2[4]).intl;
      const string = intl.string;
      const tmp5 = closure_1_1(closure_1_2[5]);
      return string(tmp ? tmp5["5SqC1n"] : tmp5.A8U0kI);
    }
    if (first1 === 2) {
      first1 = 3;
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
      let c4;
      try {
        let open;
        let found;
        let _null;
        first1 = 2;
        let tmp4 = c5;
        if (0 === c5) {
          if (arg0 === 1) {
            first1 = 3;
            throw value;
          } else if (arg0 === 2) {
            first1 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            stateFromStores = tmp4;
            open = undefined;
            conjureProjectServerCandidates = undefined;
            found = guilds.find((id) => id.id === closure_1_9);
            const tmp93 = guilds;
            if (null != stateFromStores) {
              if (null != found) {
                if (!set.has(closure_0)) {
                  const obj4 = { fromServer, guilds: tmp93 };
                  setMoveInFlight(closure_0, obj4);
                  _asyncToGenerator(obj4);
                  value = map2.get(closure_0);
                  _null = value;
                  const tmp64 = closure_8;
                  if (value == null) {
                    _null = null;
                  }
                  tmp64(_null);
                  const obj11 = _null(conjureProjectServerCandidates[8]);
                  let result = obj11.startConjureMoveSettling(closure_0);
                  c4 = 1;
                  if (null == found) {
                    c5 = 3;
                    first1 = 1;
                    const obj6 = { value: obj14.makeConjureProjectPersonal(closure_0), done: false };
                    obj14 = _null(conjureProjectServerCandidates[9]);
                    return obj6;
                  } else {
                    c5 = 2;
                    first1 = 1;
                    const obj7 = { value: obj12.setConjureProjectServer(closure_0, found.id), done: false };
                    obj12 = _null(conjureProjectServerCandidates[9]);
                    return obj7;
                  }
                }
              }
            }
            first1 = 3;
            return { value: null, done: true };
          }
        } else if (1 === tmp4) {
          c4 = 0;
          const obj9 = _null(conjureProjectServerCandidates[8]);
          const result1 = obj9.cancelConjureMoveSettling(closure_130_0);
          closure_130_3(null);
          setMoveFailed(closure_130_0, moveFailure(_asyncToGenerator, null != found));
          first1 = 3;
          return { value: null, done: true };
        } else {
          if (2 === tmp4) {
            if (arg0 === 1) {
              first1 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              first1 = 3;
              const obj8 = { value, done: true };
              return obj8;
            }
          } else if (arg0 === 1) {
            first1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            first1 = 3;
            let obj = { value, done: true };
            return obj;
          }
          c4 = 0;
          let tmp5 = stateFromStores;
          let tmp9 = setMoveInFlight(closure_130_0, null, true);
          open = function open(arg0) {
            if (null != arg0) {
              let id;
              const tmp10 = closure_2_1;
              const tmp9 = open(conjureProjectServerCandidates[10]);
              if (found != null) {
                id = found.id;
              }
              if (id == null) {
                id = null;
              }
              tmp9(tmp10, id, arg0);
            } else {
              let id1;
              const tmp3 = open(conjureProjectServerCandidates[10]);
              const tmp4 = closure_2_1;
              if (found != null) {
                id1 = found.id;
              }
              if (id1 == null) {
                id1 = null;
              }
              tmp3(tmp4, id1);
            }
          };
          let tmp10 = found;
          if (null == found) {
            let fMcCGp;
            const obj5 = _null(conjureProjectServerCandidates[11]);
            const result2 = obj5.sendConjureScopeMigration(closure_130_1, "removed");
            first1 = first1.getIntegrationStatus(closure_130_0);
            let prop;
            if (first1 != null) {
              prop = first1.owner_authorization_revoked;
            }
            conjureProjectServerCandidates = true === prop;
            const intl2 = _null(conjureProjectServerCandidates[4]).intl;
            let string = intl2.string;
            const tmp37 = stateFromStores(conjureProjectServerCandidates[5]);
            if (conjureProjectServerCandidates) {
              fMcCGp = tmp37.BNILnT;
            } else {
              fMcCGp = tmp37.fMcCGp;
            }
            const obj10 = { message: string(fMcCGp), open };
            first1 = 3;
            const obj13 = { value: obj10, done: true };
            return obj13;
          } else {
            let str = "added";
            const sendConjureScopeMigration = _null(conjureProjectServerCandidates[11]).sendConjureScopeMigration;
            const tmp90 = _null(conjureProjectServerCandidates[11]);
            const tmp91 = closure_130_1;
            if (closure_130_4) {
              str = "moved";
            }
            const result3 = sendConjureScopeMigration(tmp91, str);
            const obj15 = { message: intl.formatToPlainString(stateFromStores(conjureProjectServerCandidates[5])["J/WRVu"], obj16), open };
            intl = _null(conjureProjectServerCandidates[4]).intl;
            obj16 = { server: found.name };
            first1 = 3;
            const obj17 = { value: obj15, done: true };
            return obj17;
          }
        }
      } catch (tmp80) {
        _asyncToGenerator = tmp80;
        if (0 === c4) {
          first1 = 3;
          throw tmp80;
        } else {
          c5 = 1;
        }
      }
    }
  }), items4);
  if (!fromServer) {
    let intl = tmp(tmp2[4]).intl;
    if (fromServer) {
      let prop;
      if (tmp23 !== tmp21) {
        prop = stateFromStores(tmp2[5])["+4A5Lz"];
      }
      tmp27Result = tmp27(prop);
    }
    prop = stateFromStores(tmp2[5])["IO+at5"];
  } else {
    tmp27Result = null;
  }
  return obj2;
};
export const CONJURE_MOVE_PERSONAL = "personal";
