// Module ID: 14001
// Function ID: 14002
// Name: useConjureSharingMode
// Dependencies: [5, 32, 19, 5489, 1114, 4451, 504, 14002, 14003, 7884, 5490, 2]
// Exports: default

// Module 14001 (useConjureSharingMode)
import intl7 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import ConjureProjectStore2 from "ConjureProjectStore" /* 5489 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ConjureProjectStore = ConjureProjectStore2;
let _require, c3, c4, c5, closure_0, id;

function conjureSharingOptions(install_scope) {
  let GLdC7b;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let string2;
  let tmp6;
  let tmp6Result;
  const intl = intl7.intl;
  const string = intl.string;
  const tmp5 = _modDef4451;
  if ("user" === install_scope) {
    GLdC7b = tmp5.umob1Q;
    tmp6 = tmp4;
  } else {
    GLdC7b = tmp5.GLdC7b;
    tmp6 = tmp4;
  }
  const obj = { value: "collaborators", label: string(GLdC7b), description: string2("user" === install_scope ? tmp6Result.mU6fzr : tmp6Result.Nvva0C) };
  const intl2 = tmp2(1114).intl;
  string2 = intl2.string;
  tmp6Result = tmp6(4451);
  const items = [obj, , ];
  const obj2 = { value: "link", label: intl3.string(tmp6(4451)["ezD+PA"]), description: intl4.string(tmp6(4451).EcB0kq) };
  intl3 = tmp2(1114).intl;
  intl4 = tmp2(1114).intl;
  items[1] = obj2;
  const obj3 = { value: "public", label: intl5.string(tmp6(4451).f9AcX6), description: intl6.string(tmp6(4451).vA37l0) };
  intl5 = tmp2(1114).intl;
  intl6 = tmp2(1114).intl;
  items[2] = obj3;
  return items;
}
let isProjectOwner = ConjureProjectStore2.isProjectOwner;
const result = size.fileFinishedImporting("modules/conjure/share/useConjureSharingMode.tsx");

export default function useConjureSharingMode(arg0) {
  let c6;
  let closure_7;
  let tmp6;
  _require = arg0;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.loadShareLinks;
  if (flag === undefined) {
    flag = true;
  }
  let stateFromStores;
  c6 = undefined;
  const tmp = _require;
  let obj2 = require("get initialized");
  const items = [c6];
  const items1 = [arg0];
  stateFromStores = obj2.useStateFromStores(items, () => {
    let project = ConjureProjectStore.getProject(closure_0);
    if (project == null) {
      project = null;
    }
    return project;
  }, items1);
  const tmp4 = flag(stateFromStores[7])(arg0, flag);
  const shareLinksEnabled = tmp4.shareLinksEnabled;
  const setShareLinksEnabled = tmp4.setShareLinksEnabled;
  const reload = tmp4.reload;
  let obj3 = reload;
  const loadFailed = tmp4.loadFailed;
  [tmp6, c6] = setShareLinksEnabled(reload.useState(null), 2);
  const tmp5 = setShareLinksEnabled(reload.useState(null), 2);
  const tmp7 = setShareLinksEnabled(reload.useState(false), 2);
  isProjectOwner = tmp7[1];
  const first = tmp7[0];
  const useCallback = reload.useCallback;
  _require = shareLinksEnabled(function*(arg0, value) {
    let closure_2;
    let obj6;
    let tmp34;
    let v1;
    let v3;
    closure_0 = arg0;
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
      try {
        let closure_1;
        let c0;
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
            id = tmp;
            closure_1 = tmp34;
            c0 = undefined;
            value = undefined;
            let conjureSharingChangeResult = null;
            if (null != id) {
              const obj5 = closure_0(stateFromStores[8]);
              conjureSharingChangeResult = obj5.conjureSharingChange(tmp41, c3, tmp40);
            }
            c0 = conjureSharingChangeResult;
            if (null != id) {
              if (null != conjureSharingChangeResult) {
                const _Object = Object;
                if (0 !== Object.keys(conjureSharingChangeResult).length) {
                  closure_1_6(closure_0);
                  closure_1_7(false);
                  value = true;
                  c3 = 1;
                  c4 = 2;
                  c5 = 1;
                  const obj4 = { value: obj6.updateProjectSettings(id.id, conjureSharingChangeResult), done: false };
                  obj6 = closure_0(stateFromStores[9]);
                  return obj4;
                }
              }
            }
            c5 = 3;
            return { value: true, done: true };
          }
        } else {
          if (1 === c4) {
            c3 = 0;
            value = false;
            closure_1_7(true);
            const tmp16 = closure_1;
            if (tmp16) {
              c4 = 3;
              c5 = 1;
              const obj7 = { value: c5(), done: false };
              return obj7;
            }
          } else if (2 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              const obj8 = { value, done: true };
              return obj8;
            } else {
              if (null != c0.share_links_enabled) {
                c4(c0.share_links_enabled);
              }
              c3 = 0;
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          }
          closure_1_6(null);
          c5 = 3;
          const obj9 = { value, done: true };
          return obj9;
        }
      } catch (tmp33) {
        tmp34 = c3;
        if (0 === c3) {
          c5 = 3;
          throw tmp33;
        } else {
          c4 = 1;
        }
      }
    }
  });
  const items2 = [stateFromStores, shareLinksEnabled, setShareLinksEnabled, flag, reload];
  let install_scope;
  const callback = useCallback(function() {
    return closure_0(...arguments);
  }, items2);
  if (stateFromStores != null) {
    install_scope = stateFromStores.install_scope;
  }
  const items3 = [install_scope];
  let tmp12 = null != stateFromStores;
  const memo = obj3.useMemo(() => conjureSharingOptions(install_scope), items3);
  if (tmp12) {
    tmp12 = isProjectOwner(stateFromStores);
  }
  let tmp14 = tmp6;
  if (tmp6 == null) {
    let conjureSharingModeResult = null;
    if (null != stateFromStores) {
      const tmpResult = tmp(stateFromStores[8]);
      conjureSharingModeResult = tmpResult.conjureSharingMode(stateFromStores, shareLinksEnabled);
    }
    tmp14 = conjureSharingModeResult;
  }
  let tmp16 = null;
  if (null != stateFromStores) {
    let tmp17 = tmp6;
    if (tmp6 == null) {
      let str = "collaborators";
      const tmpResult2 = tmp(stateFromStores[10]);
      if (tmpResult2.isProjectPublic(stateFromStores)) {
        str = "public";
      }
      tmp17 = str;
    }
    let str2 = "collaborators";
    if ("public" === tmp17) {
      str2 = "public";
    }
    tmp16 = str2;
  }
  let obj4 = { project: stateFromStores, isOwner: tmp12, options: memo, access: tmp16, mode: tmp14, canChange: null != stateFromStores && tmp12, changing: null != tmp6, loadFailed, saveFailed: first, reload, changeMode: callback };
  return obj4;
};
export { conjureSharingOptions };
