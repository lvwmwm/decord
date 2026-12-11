// Module ID: 20463
// Function ID: 20464
// Name: PhoenixRolloutManager
// Dependencies: [5, 13406, 502, 3, 17916, 17914, 20464, 17917, 20465, 7619, 2]

// Module 20463 (PhoenixRolloutManager)
import LoggerDefault from "Logger" /* 3 */;
import PhoenixLaunchState from "PhoenixLaunchState" /* 17914 */;
import LaunchClient from "LaunchClient" /* 17916 */;
import PhoenixInstallRollout from "PhoenixInstallRollout" /* 17917 */;
import PhoenixRolloutExperiment from "PhoenixRolloutExperiment" /* 20464 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import MultiAccountStore from "MultiAccountStore" /* 13406 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7619 */;
import size from "module_2" /* 2 */;

const PhoenixRolloutExperimentDefault = PhoenixRolloutExperiment;
let c4;

function withTimeout() {
  return obj(...arguments);
}
let obj = function _withTimeout() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let closure_0 = arg0;
    let closure_1 = value;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c5;
      try {
        let c1;
        c6 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_2 = tmp3;
            closure_0 = closure_1;
            c1 = undefined;
            const self = this;
            const self2 = this;
            const promise = new Promise((arg0, arg1) => {
              closure_0 = arg1;
              const timeout = setTimeout(() => {
                const error = new Error("" + closure_2_0 + " timed out");
                return closure_0(error);
              }, 5000);
            });
            c5 = 1;
            const items = [closure_0, promise];
            c3 = 2;
            c6 = 1;
            const obj4 = { value: Promise.race(items), done: false };
            return obj4;
          }
        } else if (1 === c3) {
          c5 = 0;
          const _clearTimeout3 = clearTimeout;
          clearTimeout(c1);
          throw closure_4;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          const _clearTimeout2 = clearTimeout;
          clearTimeout(c1);
          c6 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          c5 = 0;
          const _clearTimeout = clearTimeout;
          clearTimeout(c1);
          c6 = 3;
          obj = { value, done: true };
          return obj;
        }
      } catch (tmp19) {
        closure_4 = tmp19;
        if (0 === c5) {
          c6 = 3;
          throw tmp19;
        } else {
          c3 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
function refreshAfterFailure() {
  return obj(...arguments);
}
obj = function _refreshAfterFailure() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj2;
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
        let closure_0;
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
            let closure_1 = tmp;
            closure_0 = tmp4;
            c3 = 1;
            c4 = 2;
            c5 = 1;
            const obj5 = { value: withTimeout(obj2.refreshPhoenixLaunchState(), "getState"), done: false };
            obj2 = PhoenixLaunchState;
            return obj5;
          }
        } else {
          if (1 === c4) {
            c3 = 0;
            closure_0 = closure_2;
            closure_129_6.error("Unable to refresh the launch state", closure_0);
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
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp15) {
        closure_2 = tmp15;
        if (0 === c3) {
          c5 = 3;
          throw tmp15;
        } else {
          c4 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
function isCurrentUser(shouldShowWishlistTab) {
  return AuthenticationStore.getId() === shouldShowWishlistTab;
}
function trackRolloutExposures(id, arg1) {
  LEGACY = arg1;
  obj = PhoenixRolloutExperiment;
  if (obj.getPhoenixRolloutConfig(id, PhoenixRolloutManager_str).forcedClient === arg1) {
    let closure_0 = id;
    const users = MultiAccountStore.getUsers();
    const everyResult = users.every((id) => id.id === closure_0);
    const obj6 = PhoenixRolloutExperimentDefault;
    const config = obj6.getConfig({ location: "rollout_applied" });
    if (everyResult) {
      const tmp10Result = PhoenixRolloutExperimentDefault;
      const config1 = tmp10Result.getConfig({ location: "rollout_applied_single_account" });
    }
    if (LEGACY == null) {
      LEGACY = LaunchClient.LaunchClient.LEGACY;
    }
    if (LEGACY === LEGACY) {
      const tmp10Result3 = PhoenixRolloutExperimentDefault;
      const config2 = tmp10Result3.getConfig({ location: "client_started" });
      if (everyResult) {
        const tmp10Result4 = PhoenixRolloutExperimentDefault;
        const config3 = tmp10Result4.getConfig({ location: "client_started_single_account" });
      }
    }
  }
}
obj = function _applyReevaluation() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let tmp20Result;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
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
        let c1;
        let tmp7;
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
            let closure_3 = tmp;
            let closure_2 = tmp2;
            const obj9 = PhoenixInstallRollout;
            const reevaluatedRolloutResult = obj9.reevaluatedRollout(closure_0, closure_1);
            c1 = reevaluatedRolloutResult;
            tmp7 = closure_0;
            const tmp20 = require;
            const tmp21 = dependencyMap;
            if (null != reevaluatedRolloutResult) {
              c4 = 1;
              c5 = 1;
              const obj4 = { value: withTimeout(tmp20Result.resetPhoenixRollout(reevaluatedRolloutResult.version), "resetRollout"), done: false };
              tmp20Result = tmp20(tmp21[5]);
              return obj4;
            }
          }
        } else if (1 === tmp5) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else if (value) {
            tmp7 = c1;
          } else {
            closure_131_6.error("The rollout reset was not stored");
            c4 = 2;
            c5 = 1;
            const obj6 = { value: closure_131_11(), done: false };
            return obj6;
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          tmp7 = closure_0;
        }
        c5 = 3;
        const obj7 = { value: tmp7, done: true };
        return obj7;
      } catch (tmp14) {
        c5 = 3;
        throw tmp14;
      }
    }
  });
  return obj(...arguments);
};
obj = function _applyPhoenixRollout() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let c0;
    let c1;
    let c2;
    let obj10;
    let obj5;
    function applyReevaluation() {
      return closure_1_15(...arguments);
    }
    let closure_0 = arg0;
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
        let closure_3;
        let closure_4;
        let closure_5;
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
            let closure_1 = tmp4;
            c0 = undefined;
            c1 = undefined;
            c2 = undefined;
            ({ userId: c0, forcedClient: c1, v: c2 } = closure_0);
            closure_3 = undefined;
            closure_4 = undefined;
            closure_5 = undefined;
            c3 = 1;
            c4 = 1;
            return { value: "format", done: null };
          }
        } else {
          if (1 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else if (closure_130_13(c0)) {
              c3 = 2;
              c4 = 1;
              const obj7 = { value: closure_130_9(obj10.refreshPhoenixLaunchState(), "getState"), done: false };
              obj10 = closure_130_0(closure_130_2[5]);
              return obj7;
            }
          } else if (2 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj8 = { value, done: true };
              return obj8;
            } else {
              closure_3 = value;
              if (null != closure_3) {
                if (closure_3.hasPhoenix) {
                  if (closure_130_13(c0)) {
                    closure_130_14(c0, c1);
                    c3 = 3;
                    c4 = 1;
                    const obj9 = { value: applyReevaluation(closure_3.rollout, c2), done: false };
                    return obj9;
                  }
                }
              }
            }
          } else if (3 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj11 = { value, done: true };
              return obj11;
            } else {
              closure_4 = value;
              if (closure_130_13(c0)) {
                const obj4 = closure_130_0(closure_130_2[7]);
                if (obj4.shouldStoreRollout(closure_4, c0, c1, closure_130_0(closure_130_2[8]).hasRolloutOwnerLeft)) {
                  let tmp23 = null;
                  if (null != c1) {
                    tmp23 = null;
                    if (c1 !== closure_3.client) {
                      tmp23 = c1;
                    }
                  }
                  closure_5 = tmp23;
                  c3 = 4;
                  c4 = 1;
                  const obj12 = { value: closure_130_9(obj5.storePhoenixRollout(c0, c1, closure_5), "setRollout"), done: false };
                  obj5 = closure_130_0(closure_130_2[5]);
                  return obj12;
                }
              }
            }
          } else if (4 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj13 = { value, done: true };
              return obj13;
            } else if (!value) {
              closure_130_6.error("The rollout owner was not stored");
              c3 = 5;
              c4 = 1;
              const obj14 = { value: closure_130_11(), done: false };
              return obj14;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            obj = { value, done: true };
            return obj;
          }
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp57) {
        c4 = 3;
        throw tmp57;
      }
    }
  });
  return obj(...arguments);
};
obj = function _applyAfter() {
  obj = _asyncToGenerator(async (value, arg1) => {
    let closure_1 = arg1;
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    return (async (arg0, value) => {
      function applyPhoenixRollout() {
        return closure_1_16(...arguments);
      }
      if (c7 === 2) {
        c7 = 3;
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
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              closure_3 = tmp;
              closure_2 = tmp10;
              value = closure_1;
              c6 = 1;
              c7 = 1;
              return { value, done: false };
            }
          } else if (1 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              c5 = 1;
              c6 = 4;
              c7 = 1;
              const obj6 = { value: applyPhoenixRollout(value), done: false };
              return obj6;
            }
          } else if (2 === c6) {
            c5 = 0;
            closure_1 = closure_4;
            closure_131_6.error("Unable to apply the Phoenix rollout", closure_1);
            c6 = 3;
            c7 = 1;
            const obj7 = { value: closure_131_11(), done: false };
            return obj7;
          } else {
            if (3 === c6) {
              if (arg0 === 1) {
                c7 = 3;
                throw value;
              } else if (arg0 === 2) {
                c7 = 3;
                return { value, done: true };
              }
            } else if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              c7 = 3;
              return { value, done: true };
            } else {
              c5 = 0;
            }
            c7 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp17) {
          closure_4 = tmp17;
          if (0 === c5) {
            c7 = 3;
            throw tmp17;
          } else {
            c6 = 2;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
function enqueuePhoenixRollout() {
  function applyAfter() {
    return obj(...arguments);
  }
  try {
    const id = AuthenticationStore.getId();
    if (null != id) {
      if ("" !== id) {
        obj = { userId: id };
        const obj2 = PhoenixRolloutExperiment;
        const merged = Object.assign(obj2.getPhoenixRolloutConfig(tmp3, PhoenixRolloutManager_str));
        closure_17 = applyAfter(closure_17, obj);
        return closure_17;
      }
    }
    return closure_17;
  } catch (tmp13) {
    logger.error("Unable to read the Phoenix rollout", tmp13);
  }
}
const tmp2 = new LoggerDefault("PhoenixRolloutManager");
const logger = tmp2;
const PhoenixRolloutManager_str = "PhoenixRolloutManager";
let LEGACY = LaunchClient.LaunchClient.LEGACY;
let closure_17 = Promise.resolve();
class PhoenixRolloutManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    applyArgumentsResult.actions = { POST_CONNECTION_OPEN: applyArgumentsResult.handlePostConnectionOpen };
    return applyArgumentsResult;
  }
  handlePostConnectionOpen() {
    return enqueuePhoenixRollout();
  }
}
const prototype = PhoenixRolloutManager.prototype;
const phoenixRolloutManager = new PhoenixRolloutManager();
const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/native/PhoenixRolloutManager.tsx");

export default phoenixRolloutManager;
