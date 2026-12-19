// Module ID: 14260
// Function ID: 14261
// Name: PhoenixLaunchState
// Dependencies: [5, 19, 3, 1261, 14261, 14262, 1266, 14263, 2]
// Exports: getPhoenixInstallState, resetPhoenixRollout, setShouldLaunchPhoenix, storePhoenixRollout, useIsPhoenixInstalled, useIsPhoenixRolloutForced, useShouldLaunchPhoenix

// Module 14260 (PhoenixLaunchState)
import LoggerDefault from "Logger" /* 3 */;
import react_nativeDefault from "react-native" /* 14261 */;
import LaunchClient2 from "LaunchClient" /* 14262 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import module_1261 from "module_1261" /* 1261 */;
import size from "module_2" /* 2 */;

let c5, c6, c8;

function readPhoenixLaunchState() {
  return closure_1_15(...arguments);
}
function beginOperation(arg0) {
  closure_8[arg0] = closure_8[arg0] + 1;
  return closure_8[arg0];
}
function isLatestOperation(arg0, arg1) {
  return null != arg1 && arg1 === closure_8[arg0];
}
function getPhoenixLaunchNativeState() {
  return obj(...arguments);
}
let obj = function _getPhoenixLaunchNativeState() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0;
    let obj2;
    let obj8;
    let tmp37Result;
    let toLaunchClientResult;
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      try {
        let tmp;
        let hasPhoenix;
        let client;
        let rolloutOwnerId;
        let rolloutClient;
        let rolloutVersion;
        let ownerId;
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            let closure_1 = tmp4;
            tmp = undefined;
            hasPhoenix = undefined;
            client = undefined;
            rolloutOwnerId = undefined;
            rolloutClient = undefined;
            rolloutVersion = undefined;
            ownerId = undefined;
            const tmp37 = importDefault;
            if (null == react_nativeDefault) {
              c3 = 3;
              return { value: null, done: true };
            } else {
              c2 = 1;
              c3 = 1;
              const obj6 = { value: tmp37Result.getState(), done: false };
              tmp37Result = tmp37(dependencyMap[4]);
              return obj6;
            }
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          tmp = value;
          hasPhoenix = tmp.hasPhoenix;
          client = tmp.client;
          rolloutOwnerId = tmp.rolloutOwnerId;
          rolloutClient = tmp.rolloutClient;
          rolloutVersion = tmp.rolloutVersion;
          let tmp6 = null;
          if ("" !== rolloutOwnerId) {
            tmp6 = rolloutOwnerId;
          }
          ownerId = tmp6;
          obj = { hasPhoenix, client: obj2.toLaunchClient(client), rollout: obj8 };
          obj2 = closure_129_0(closure_129_2[5]);
          obj8 = { ownerId, client: toLaunchClientResult, version: rolloutVersion };
          toLaunchClientResult = null;
          if (null != ownerId) {
            toLaunchClientResult = null;
            if ("" !== rolloutClient) {
              const obj4 = closure_129_0(closure_129_2[5]);
              toLaunchClientResult = obj4.toLaunchClient(rolloutClient);
            }
          }
          c3 = 3;
          const obj9 = { value: obj, done: true };
          return obj9;
        }
      } catch (tmp25) {
        c3 = 3;
        throw tmp25;
      }
    }
  });
  return obj(...arguments);
};
function refreshPhoenixLaunchState() {
  return obj(...arguments);
}
obj = function _refreshPhoenixLaunchState() {
  obj = _asyncToGenerator(async () => {
    let c3;
    let closure_0 = beginOperation("launch");
    let closure_1 = beginOperation("rollout");
    await getPhoenixLaunchNativeState();
    const value = arg1;
    if (null != value) {
      const tmp10 = closure_1;
      let tmp11 = closure_129_0;
      obj = closure_129_0(closure_129_2[6]);
      obj.batchUpdates(() => {
        let obj4;
        let tmp3 = null != closure_1_0;
        setState = setState.setState;
        obj = { hasPhoenix: closure_1_2.hasPhoenix };
        if (tmp3) {
          tmp3 = tmp2 === closure_2_8.launch;
        }
        let tmp5 = null;
        if (tmp3) {
          tmp5 = { shouldLaunchPhoenix: closure_1_2.client === closure_0(c2[5]).LaunchClient.PHOENIX };
          const obj2 = { shouldLaunchPhoenix: closure_1_2.client === closure_0(c2[5]).LaunchClient.PHOENIX };
        }
        const merged = Object.assign(tmp5);
        let tmp13 = null;
        const tmp11 = null != closure_1_1 && tmp10 === closure_2_8.rollout;
        if (tmp11) {
          const obj3 = { isRolloutForced: obj4.isRolloutForced(closure_1_2.rollout) };
          tmp13 = obj3;
          obj4 = closure_0(c2[7]);
        }
        const merged1 = Object.assign(tmp13);
        return setState(obj);
      });
    }
    return value;
  });
  return obj(...arguments);
};
obj = function _readPhoenixLaunchState() {
  obj = _asyncToGenerator(async (arg0, value) => {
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
        return { value: "JSON", done: "+95" };
      }
    } else {
      let c3;
      try {
        let closure_0;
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
            let closure_1 = tmp;
            closure_0 = tmp4;
            c3 = 1;
            c4 = 2;
            c5 = 1;
            const obj4 = { value: refreshPhoenixLaunchState(), done: false };
            return obj4;
          }
        } else {
          if (1 === c4) {
            c3 = 0;
            closure_0 = closure_2;
            let c7 = null;
            logger.error("Failed to read the launch client", closure_0);
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
          }
          c5 = 3;
          return { value: "JSON", done: "+95" };
        }
      } catch (tmp13) {
        closure_2 = tmp13;
        if (0 === c3) {
          c5 = 3;
          throw tmp13;
        } else {
          c4 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
function loadPhoenixLaunchState() {
  if (closure_7 == null) {
    closure_7 = readPhoenixLaunchState();
  }
  return closure_7;
}
obj = function _getPhoenixInstallState() {
  obj = _asyncToGenerator(async () => {
    let c2;
    let c3;
    let closure_0;
    let closure_1;
    await loadPhoenixLaunchState();
    const tmp2 = closure_129_6.getState();
    obj = { isInstalled: tmp2.hasPhoenix, isRolloutForced: tmp2.isRolloutForced };
    return obj;
  });
  return obj(...arguments);
};
function storeLaunchClient() {
  return obj(...arguments);
}
obj = function _storeLaunchClient() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let state;
    let tmp24Result;
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      try {
        let closure_1;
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
            closure_1 = undefined;
            value = undefined;
            const tmp23 = closure_0;
            const tmp24 = importDefault;
            if (null == react_nativeDefault) {
              c4 = 3;
              return { value: false, done: true };
            } else {
              closure_1 = beginOperation("launch");
              c3 = 1;
              c4 = 1;
              const obj4 = { value: tmp24Result.setClient(tmp23), done: false };
              tmp24Result = tmp24(dependencyMap[4]);
              return obj4;
            }
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          const tmp7 = value && closure_130_10("launch", closure_1);
          if (tmp7) {
            obj = closure_130_0(closure_130_2[6]);
            obj.batchUpdates(() => {
              obj = { shouldLaunchPhoenix: closure_1_0 === closure_0(closure_2[5]).LaunchClient.PHOENIX };
              return state.setState(obj);
            });
          }
          c4 = 3;
          const obj6 = { value, done: true };
          return obj6;
        }
      } catch (tmp19) {
        c4 = 3;
        throw tmp19;
      }
    }
  });
  return obj(...arguments);
};
obj = function _storePhoenixRollout() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let tmp3;
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    if (c8 === 2) {
      c8 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      try {
        let c2;
        c8 = 2;
        const tmp4 = c7;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            let obj3 = { value, done: true };
            return obj3;
          } else {
            let setState = tmp4;
            value = tmp;
            c2 = undefined;
            let tmp28 = closure_2;
            if (closure_2 === undefined) {
              tmp28 = null;
            }
            c2 = tmp28;
            let closure_3;
            let closure_4;
            value = undefined;
            c7 = 1;
            c8 = 1;
            return { value: "formatToPlainString", done: true };
          }
        } else if (1 === tmp4) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else if (null == closure_134_1(closure_134_2[4])) {
            c8 = 3;
            return { value: false, done: true };
          } else {
            closure_3 = closure_134_9("rollout");
            let tmp14 = null;
            if (null != c2) {
              tmp14 = closure_134_9("launch");
            }
            closure_4 = tmp14;
            let c3 = closure_1;
            const setRollout = closure_134_1(closure_134_2[4]).setRollout;
            const tmp19 = closure_134_1(closure_134_2[4]);
            const tmp20 = closure_0;
            if (closure_1 == null) {
              c3 = "";
            }
            let c4 = c2;
            const tmp23 = c3;
            if (c2 == null) {
              c4 = "";
            }
            c7 = 2;
            c8 = 1;
            const obj5 = { value: setRollout(tmp20, tmp23, c4), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          let tmp5 = value;
          const tmp6 = value;
          if (tmp6) {
            const tmp8 = closure_134_0;
            let tmp9 = closure_134_2;
            obj = closure_134_0(closure_134_2[6]);
            obj.batchUpdates(() => {
              let tmp3 = null != closure_1_3;
              setState = setState.setState;
              if (tmp3) {
                tmp3 = tmp2 === c8.rollout;
              }
              let tmp5 = null;
              if (tmp3) {
                tmp5 = { isRolloutForced: null != closure_1_1 };
                obj = { isRolloutForced: null != closure_1_1 };
              }
              const obj2 = {};
              const merged = Object.assign(tmp5);
              let tmp9 = null;
              if (null != closure_1_2) {
                tmp9 = null;
                const tmp11 = null != closure_1_4 && tmp10 === c8.launch;
                if (tmp11) {
                  tmp9 = { shouldLaunchPhoenix: tmp8 === closure_0(closure_2[5]).LaunchClient.PHOENIX };
                  const obj3 = { shouldLaunchPhoenix: tmp8 === closure_0(closure_2[5]).LaunchClient.PHOENIX };
                }
              }
              const merged1 = Object.assign(tmp9);
              return setState(obj2);
            });
          }
          let tmp11 = value;
          c8 = 3;
          const obj7 = { value, done: true };
          return obj7;
        }
      } catch (tmp29) {
        c8 = 3;
        throw tmp29;
      }
    }
  });
  return obj(...arguments);
};
obj = function _resetPhoenixRollout() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let tmp24Result;
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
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
            let closure_2 = tmp;
            closure_0 = undefined;
            value = undefined;
            const tmp23 = closure_0;
            const tmp24 = importDefault;
            if (null == react_nativeDefault) {
              c4 = 3;
              return { value: false, done: true };
            } else {
              closure_0 = beginOperation("rollout");
              c3 = 1;
              c4 = 1;
              const obj4 = { value: tmp24Result.resetRollout(tmp23), done: false };
              tmp24Result = tmp24(dependencyMap[4]);
              return obj4;
            }
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          const tmp7 = value && closure_130_10("rollout", closure_0);
          if (tmp7) {
            obj = closure_130_0(closure_130_2[6]);
            obj.batchUpdates(() => state.setState({ isRolloutForced: false }));
          }
          c4 = 3;
          const obj6 = { value, done: true };
          return obj6;
        }
      } catch (tmp19) {
        c4 = 3;
        throw tmp19;
      }
    }
  });
  return obj(...arguments);
};
obj = function _setShouldLaunchPhoenix() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      let c4;
      try {
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let LEGACY;
            let closure_2 = tmp;
            let closure_1 = tmp4;
            c4 = 1;
            const LaunchClient = LaunchClient2.LaunchClient;
            const tmp13 = storeLaunchClient;
            if (closure_0) {
              LEGACY = LaunchClient.PHOENIX;
            } else {
              LEGACY = LaunchClient.LEGACY;
            }
            c5 = 2;
            c6 = 1;
            const obj4 = { value: tmp13(LEGACY), done: false };
            return obj4;
          }
        } else {
          if (1 === c5) {
            c4 = 0;
            closure_0 = closure_3;
            closure_130_5.error("Failed to set the launch client", closure_0);
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c4 = 0;
          }
          c6 = 3;
          return { value: "JSON", done: "+95" };
        }
      } catch (tmp16) {
        closure_3 = tmp16;
        if (0 === c4) {
          c6 = 3;
          throw tmp16;
        } else {
          c5 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
let tmp2 = new LoggerDefault("PhoenixLaunchState");
let closure_5 = tmp2;
let closure_6 = module_1261.createWithEqualityFn(() => ({ hasPhoenix: false, shouldLaunchPhoenix: false, isRolloutForced: false }));
let closure_7 = null;
let closure_8 = { launch: 0, rollout: 0 };
const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/native/PhoenixLaunchState.tsx");

export { getPhoenixLaunchNativeState };
export { refreshPhoenixLaunchState };
export function getPhoenixInstallState() {
  return obj(...arguments);
}
export function useIsPhoenixInstalled() {
  const effect = react.useEffect(() => {
    if (closure_7 == null) {
      closure_7 = readPhoenixLaunchState();
    }
  }, []);
  return closure_6((hasPhoenix) => hasPhoenix.hasPhoenix);
}
export function useShouldLaunchPhoenix() {
  return closure_6((shouldLaunchPhoenix) => shouldLaunchPhoenix.shouldLaunchPhoenix);
}
export function useIsPhoenixRolloutForced() {
  const effect = react.useEffect(() => {
    if (closure_7 == null) {
      closure_7 = readPhoenixLaunchState();
    }
  }, []);
  return closure_6((isRolloutForced) => isRolloutForced.isRolloutForced);
}
export { storeLaunchClient };
export function storePhoenixRollout() {
  return obj(...arguments);
}
export function resetPhoenixRollout() {
  return obj(...arguments);
}
export function setShouldLaunchPhoenix() {
  return obj(...arguments);
}
