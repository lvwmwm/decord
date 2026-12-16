// Module ID: 19263
// Function ID: 19264
// Name: useConjureLinkedApps
// Dependencies: [5, 32, 19, 5489, 504, 7884, 19264, 1114, 4451, 2]
// Exports: default

// Module 19263 (useConjureLinkedApps)
import ConjureActionCreators from "ConjureActionCreators" /* 7884 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import ConjureProjectStore_mod from "ConjureProjectStore" /* 5489 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_1, closure_3, importDefault, project_id;

let _asyncToGenerator = _asyncToGenerator_mod;
let react = react_mod;
let ConjureProjectStore = ConjureProjectStore_mod;
let closure_7 = [];
let closure_8 = [];
let closure_9 = { live: false, hasPreview: true };
const result = size.fileFinishedImporting("modules/conjure/linked_apps/useConjureLinkedApps.tsx");

export default function useConjureLinkedApps(projectId, arg1) {
  let closure_5;
  let closure_6;
  let current;
  let first1;
  let stateFromStores;
  let tmp14;
  let tmp15;
  let tmp2;
  let tmp3;
  _require = projectId;
  importDefault = arg1;
  let obj = react;
  let tmp = first1(react.useState(projectId), 2);
  [tmp2, tmp3] = tmp;
  const tmp4 = closure_7;
  const tmp5 = first1(react.useState(closure_7), 2);
  const callers = tmp5[0];
  let tmp7 = tmp5[1];
  _asyncToGenerator = tmp7;
  const tmp9 = first1(react.useState(closure_8), 2);
  first1 = tmp9[0];
  react = tmp11;
  [tmp14, tmp15] = first1(react.useState(stateFromStores), 2);
  ConjureProjectStore = tmp15;
  const tmp13 = first1(react.useState(stateFromStores), 2);
  const tmp16 = first1(react.useState(false), 2);
  closure_7 = tmp18;
  const first2 = tmp16[0];
  const tmp19 = first1(react.useState(false), 2);
  const tmp8 = closure_8;
  closure_8 = tmp21;
  const first3 = tmp19[0];
  const tmp12 = stateFromStores;
  if (tmp2 !== projectId) {
    tmp3(projectId);
    tmp7(tmp4);
    tmp9[1](tmp8);
    tmp15(tmp12);
    tmp16[1](false);
    tmp19[1](false);
  }
  const tmp28 = _require;
  let obj2 = require("get initialized");
  let items = [ConjureProjectStore];
  let items1 = [projectId];
  stateFromStores = obj2.useStateFromStores(items, () => {
    const project = ConjureProjectStore.getProject(current);
    let guild_id;
    if (project != null) {
      guild_id = project.guild_id;
    }
    if (guild_id == null) {
      guild_id = null;
    }
    return guild_id;
  }, items1);
  const items2 = [arg1, stateFromStores];
  const effect = obj.useEffect(() => {
    const tmp = closure_1 && null != stateFromStores && "unattempted" === ConjureProjectStore.getGuildProjectsFetchState(stateFromStores);
    if (tmp) {
      const obj = ConjureActionCreators;
      obj.listGuildProjects(stateFromStores);
    }
  }, items2);
  let closure_10 = obj.useRef(projectId);
  const items3 = [projectId];
  const effect1 = obj.useEffect(() => {
    closure_10.current = current;
  }, items3);
  let obj3 = require("get initialized");
  const items4 = [ConjureProjectStore];
  const items5 = [projectId];
  const stateFromStoresArray = obj3.useStateFromStoresArray(items4, () => {
    const f138147 = (id) => id.id;
    const items = [...ConjureProjectStore.getOwnedProjects(), ...ConjureProjectStore.getSharedWithMeProjects(), ...ConjureProjectStore.getRailProjects()];
    const items1 = [...new Set(items.map(f138147))];
    new Set(items.map(f138147));
    const found = items1.filter((item) => item !== current);
    return found.sort();
  }, items5);
  const items6 = [projectId, arg1];
  const effect2 = obj.useEffect(() => {
    let _false;
    function load() {
      return obj(...arguments);
    }
    let obj = function _load() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let obj3;
        let v1;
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
          let c2;
          try {
            let closure_0;
            c4 = 2;
            if (0 === c3) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                closure_1 = tmp;
                closure_0 = undefined;
                c2 = 1;
                c3 = 2;
                c4 = 1;
                const obj5 = { value: obj3.fetchLinkedApps(closure_0), done: false };
                obj3 = _false(callers[6]);
                return obj5;
              }
            } else {
              if (1 === c3) {
                c2 = 0;
              } else if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c2 = 0;
                c4 = 3;
                const obj6 = { value, done: true };
                return obj6;
              } else {
                closure_0 = value;
                const tmp22 = closure_129_0;
                if (tmp22) {
                  c3(closure_0.callers);
                  obj = { live: true === closure_0.live, hasPreview: closure_0.has_preview };
                  closure_1_6(obj);
                  c2 = 0;
                } else {
                  c2 = 0;
                  c4 = 3;
                  return { value: "IconComponent", done: "IconComponent" };
                }
              }
              c4 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp15) {
            if (0 === c2) {
              c4 = 3;
              throw tmp15;
            } else {
              c3 = 1;
            }
          }
        }
      });
      return obj(...arguments);
    };
    if (obj) {
      let c0 = true;
      const tmp = load();
      return () => {
        let c0 = false;
      };
    }
  }, items6);
  const items7 = [projectId, arg1, stateFromStoresArray];
  const effect3 = obj.useEffect(() => {
    let _false;
    function loadTargets() {
      return obj(...arguments);
    }
    let obj = function _loadTargets() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let obj2;
        if (c4 === 2) {
          c4 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj3 = { value, done: true };
            return obj3;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          let c2;
          try {
            let targets;
            c4 = 2;
            if (0 === c3) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                closure_1 = tmp;
                targets = undefined;
                c2 = 1;
                c3 = 2;
                c4 = 1;
                const obj5 = { value: obj2.fetchLinkedAppTargets(targets, closure_1_11), done: false };
                obj2 = _false(callers[6]);
                return obj5;
              }
            } else {
              if (1 === c3) {
                c2 = 0;
              } else if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c2 = 0;
                c4 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                targets = value;
                const tmp7 = closure_129_0;
                if (tmp7) {
                  closure_1_5(targets.targets);
                }
                c2 = 0;
              }
              c4 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp15) {
            if (0 === c2) {
              c4 = 3;
              throw tmp15;
            } else {
              c3 = 1;
            }
          }
        }
      });
      return obj(...arguments);
    };
    const tmp = obj;
    if (tmp) {
      if (0 !== stateFromStoresArray.length) {
        let c0 = true;
        const tmp3 = loadTargets();
        return () => {
          let c0 = false;
        };
      }
    }
  }, items7);
  let obj4 = require("get initialized");
  const items8 = [ConjureProjectStore];
  const items9 = [projectId];
  let stateFromStores1 = obj4.useStateFromStores(items8, () => ConjureProjectStore.getProject(current), items9);
  let obj5 = require("get initialized");
  const items10 = [ConjureProjectStore];
  const items11 = [callers, first1];
  const stateFromStoresObject = obj5.useStateFromStoresObject(items10, () => {
    let project;
    let items = [...first1];
    return Object.fromEntries(items.map((project_id) => {
      project_id = project_id.project_id;
      const items = [project_id, project.getProject(project_id)];
      return items;
    }));
  }, items11);
  const items12 = [callers, stateFromStoresObject, first1];
  const memo = obj.useMemo(() => {
    let items = [...first1];
    return Object.fromEntries(items.map((project_id) => {
      project_id = project_id.project_id;
      const items = [project_id, ];
      let name;
      if (stateFromStoresObject[project_id] != null) {
        name = tmp.name;
      }
      if (name == null) {
        const intl = current(first[7]).intl;
        const obj = { projectId: project_id };
        name = intl.formatToPlainString(closure_1(first[8]).HHCa93, obj);
      }
      items[1] = name;
      return items;
    }));
  }, items12);
  const useCallback = obj.useCallback;
  _asyncToGenerator(async (arg0, build) => {
    let ref;
    closure_0 = arg0;
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      let obj5;
      let tmp;
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp4;
              closure_1_7(false);
              closure_1_8(false);
              c4 = 1;
              c5 = 2;
              c6 = 1;
              const obj4 = { build };
              const obj6 = { value: obj5.linkConjureApp(closure_0, closure_0, obj4), done: false };
              obj5 = closure_0(callers[6]);
              return obj6;
            }
          } else if (1 === c5) {
            c4 = 0;
            if (ref.current === closure_0) {
              closure_1_7(true);
            }
            c6 = 3;
            return { value: false, done: true };
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            let obj = { value, done: true };
            return obj;
          } else {
            c4 = 0;
            if (ref.current === closure_0) {
              closure_1_8(true);
              tmp((arr) => arr.map((project_id) => {
                let tmp = project_id;
                if (project_id.project_id === closure_1_0) {
                  const obj = { build };
                  const merged = Object.assign(project_id);
                  tmp = obj;
                }
                return tmp;
              }));
            }
            c6 = 3;
            return { value: true, done: true };
          }
        } catch (tmp20) {
          if (0 === c4) {
            c6 = 3;
            throw tmp20;
          } else {
            c5 = 1;
          }
        }
      }
    })();
  });
  const items13 = [projectId];
  const callback = useCallback(function(arg0, arg1) {
    return closure_0(...arguments);
  }, items13);
  const useCallback2 = obj.useCallback;
  _asyncToGenerator(async (arg0, value) => {
    let obj2;
    let v0;
    closure_0 = arg0;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c3;
      try {
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_2 = tmp;
            closure_1 = tmp4;
            closure_1_7(false);
            closure_1_8(false);
            c3 = 1;
            c4 = 2;
            c5 = 1;
            const obj5 = { value: obj2.unlinkConjureApp(closure_0, closure_0), done: false };
            obj2 = closure_0(callers[6]);
            return obj5;
          }
        } else if (1 === c4) {
          c3 = 0;
          if (ref.current === closure_0) {
            closure_1_7(true);
          }
          c5 = 3;
          return { value: false, done: true };
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          c5 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c3 = 0;
          if (ref.current === closure_0) {
            closure_1_8(true);
            c3((arr) => arr.filter((project_id) => project_id.project_id !== closure_1_0));
          }
          c5 = 3;
          return { value: true, done: true };
        }
      } catch (tmp28) {
        if (0 === c3) {
          c5 = 3;
          throw tmp28;
        } else {
          c4 = 1;
        }
      }
    }
  });
  const items14 = [projectId];
  const callback2 = useCallback2(function(arg0) {
    return closure_0(...arguments);
  }, items14);
  const useCallback3 = obj.useCallback;
  _asyncToGenerator(async (arg0, build) => {
    let ref;
    closure_0 = arg0;
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      let obj5;
      let tmp;
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c6 = 2;
          if (0 === v1) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_3 = tmp;
              closure_2 = tmp4;
              closure_1_7(false);
              closure_1_8(false);
              c4 = 1;
              v1 = 2;
              c6 = 1;
              const obj4 = { build };
              const obj6 = { value: obj5.linkConjureApp(closure_0, closure_0, obj4), done: false };
              obj5 = closure_0(callers[6]);
              return obj6;
            }
          } else if (1 === v1) {
            c4 = 0;
            if (ref.current === closure_0) {
              closure_1_7(true);
            }
            c6 = 3;
            return { value: false, done: true };
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            let obj = { value, done: true };
            return obj;
          } else {
            c4 = 0;
            if (ref.current === closure_0) {
              closure_1_8(true);
              v1((arr) => arr.map((project_id) => {
                let tmp = project_id;
                if (project_id.project_id === closure_1_0) {
                  const obj = { build };
                  const merged = Object.assign(project_id);
                  tmp = obj;
                }
                return tmp;
              }));
            }
            c6 = 3;
            return { value: true, done: true };
          }
        } catch (tmp20) {
          if (0 === c4) {
            c6 = 3;
            throw tmp20;
          } else {
            v1 = 1;
          }
        }
      }
    })();
  });
  const items15 = [projectId];
  const callback3 = useCallback3(function(arg0, arg1) {
    return closure_0(...arguments);
  }, items15);
  const useCallback4 = obj.useCallback;
  _require = _asyncToGenerator(async (arg0, value) => {
    let obj2;
    let v3;
    closure_0 = arg0;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c3;
      try {
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_2 = tmp;
            closure_1 = tmp4;
            closure_1_7(false);
            closure_1_8(false);
            c3 = 1;
            c4 = 2;
            c5 = 1;
            const obj5 = { value: obj2.unlinkConjureApp(closure_0, closure_0), done: false };
            obj2 = closure_0(callers[6]);
            return obj5;
          }
        } else if (1 === c4) {
          c3 = 0;
          if (ref.current === closure_0) {
            closure_1_7(true);
          }
          c5 = 3;
          return { value: false, done: true };
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          c5 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c3 = 0;
          if (ref.current === closure_0) {
            closure_1_8(true);
            c5((arr) => arr.filter((project_id) => project_id.project_id !== closure_1_0));
          }
          c5 = 3;
          return { value: true, done: true };
        }
      } catch (tmp28) {
        if (0 === c3) {
          c5 = 3;
          throw tmp28;
        } else {
          c4 = 1;
        }
      }
    }
  });
  const items16 = [projectId];
  let name;
  const callback4 = useCallback4(function(arg0) {
    return closure_0(...arguments);
  }, items16);
  if (stateFromStores1 != null) {
    name = stateFromStores1.name;
  }
  if (name == null) {
    let intl = tmp28(tmp29[7]).intl;
    let obj6 = { projectId };
    name = intl.formatToPlainString(require("module_4451").HHCa93, obj6);
  }
  const obj9 = { name, project: stateFromStores1, live: null, hasPreview: null, callers, targets: first1, projects: stateFromStoresObject, names: memo, failed: first2, saved: first3, setBuild: callback, remove: callback2, setTargetBuild: callback3, removeTarget: callback4 };
  if (stateFromStores1 == null) {
    stateFromStores1 = null;
  }
  ({ live: obj7.live, hasPreview: obj7.hasPreview } = tmp14);
  return obj9;
};
