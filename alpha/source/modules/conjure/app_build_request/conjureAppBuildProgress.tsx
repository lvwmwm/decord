// Module ID: 19429
// Function ID: 19430
// Name: conjureAppBuildProgress
// Dependencies: [32, 5, 19, 10939, 572, 1114, 4451, 2]
// Exports: dismissConjureAppBuildProgress, formatConjureAppBuildProgress, getConjureAppBuildProgress, startConjureAppBuildProgress, useConjureAppBuildProgress

// Module 19429 (conjureAppBuildProgress)
import DispatcherDefault from "Dispatcher" /* 572 */;
import intl5 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let c10, c2, c9, set2;

const f120005 = (name) => name.name;
function notify() {
  for (const item10005 of set) {
    let item10005Result = item10005();
    continue;
  }
}
function clearRun(callerProjectId) {
  const value = map.get(callerProjectId);
  obj = map;
  if (null != value) {
    const _clearTimeout = clearTimeout;
    clearTimeout(value.timer);
    obj.delete(callerProjectId);
    notify();
  }
}
function runAutoPublish() {
  return obj(...arguments);
}
let obj = function _runAutoPublish() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let tmp3;
    function resetRunTimer(timer, arg1) {
      clearTimeout(timer.timer);
      timer.timer = setTimeout(() => {
        const callerProjectId = timer.callerProjectId;
        const value = closure_2_6.get(callerProjectId);
        obj = closure_2_6;
        if (null != value) {
          const _clearTimeout = clearTimeout;
          clearTimeout(value.timer);
          obj.delete(callerProjectId);
          closure_2_9();
        }
      }, 360000);
    }
    let closure_0 = arg0;
    if (c10 === 2) {
      c10 = 3;
      const str = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      while (true) {
        let closure_1;
        let closure_2;
        let c3;
        let closure_4;
        let c5;
        c10 = 2;
        let tmp4 = c9;
        if (0 === c9) {
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c10 = 3;
            let obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_6 = tmp;
            let closure_5 = tmp4;
            let tmp105 = closure_0;
            closure_1 = undefined;
            closure_2 = undefined;
            c3 = undefined;
            closure_4 = undefined;
            c5 = undefined;
            if (!closure_0.publishInFlight) {
              let targets = tmp105.targets;
              let found = targets.filter((projectId) => {
                let published;
                published = published.published;
                const hasItem = published.has(projectId.projectId);
                let tmp3 = !hasItem;
                if (tmp3) {
                  let hasItem1 = null == tmp.publishProjectIds;
                  if (!hasItem1) {
                    const publishProjectIds = tmp.publishProjectIds;
                    hasItem1 = publishProjectIds.has(projectId.projectId);
                  }
                  tmp3 = hasItem1;
                }
                return tmp3;
              });
              if (0 !== found.length) {
                tmp105.publishInFlight = true;
                tmp105.phase = "publishing";
                let tmp83 = resetRunTimer(tmp105, 360000);
                let tmp85 = notify();
                c8 = 1;
                let _Promise = Promise;
                c9 = 2;
                c10 = 1;
                let obj4 = {
                  value: Promise.all(found.map((() => {
                                closure_0 = closure_1_4(function*(arg0, value) {
                                  let obj4;
                                  closure_0 = arg0;
                                  if (c3 === 2) {
                                    c3 = 3;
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
                                    try {
                                      let obj5;
                                      c3 = 2;
                                      if (0 === c2) {
                                        if (arg0 === 1) {
                                          c3 = 3;
                                          throw value;
                                        } else if (arg0 === 2) {
                                          c3 = 3;
                                          const obj3 = { value, done: true };
                                          return obj3;
                                        } else {
                                          obj5 = { targetId: closure_0.projectId };
                                          c2 = 1;
                                          c3 = 1;
                                          const obj6 = { value: obj4.publishConjureProjectOnSocket(closure_0.projectId, closure_0.callerProjectId), done: false };
                                          obj4 = closure_0(closure_2_2[3]);
                                          return obj6;
                                        }
                                      } else if (arg0 === 1) {
                                        c3 = 3;
                                        throw value;
                                      } else if (arg0 === 2) {
                                        c3 = 3;
                                        const obj7 = { value, done: true };
                                        return obj7;
                                      } else {
                                        obj5.outcome = value;
                                        c3 = 3;
                                        obj = { value: obj5, done: true };
                                        return obj;
                                      }
                                    } catch (tmp10) {
                                      c3 = 3;
                                      throw tmp10;
                                    }
                                  }
                                });
                                return function() {
                                  return closure_0(...arguments);
                                };
                              })())),
                  done: false
                };
                return obj4;
              } else if (tmp105.callerSettledAfterBuild) {
                let tmp82 = clearRun(tmp105.callerProjectId);
              } else {
                tmp105.phase = "connecting";
                let tmp80 = notify();
              }
            }
          }
        } else if (1 === tmp4) {
          c8 = 0;
          if (closure_134_6.get(closure_0.callerProjectId) !== closure_0) {
            c10 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          } else {
            closure_0.publishInFlight = false;
            closure_0.phase = "publish_failed";
            let tmp78 = closure_134_9();
            c10 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          let closure_3;
          if (2 === tmp4) {
            if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 0;
              c10 = 3;
              let obj5 = { value, done: true };
              return obj5;
            } else {
              closure_1 = value;
              c8 = 0;
              if (closure_134_6.get(closure_0.callerProjectId) === closure_0) {
                closure_0.publishInFlight = false;
                let found1 = closure_1.filter((outcome) => "pending" === outcome.outcome);
                found1.map((targetId) => targetId.targetId);
                closure_2 = closure_1;
                closure_1 = closure_1[Symbol.iterator]();
                while (closure_1 !== undefined) {
                  c8 = 2;
                  c3 = tmp13;
                  let tmp16 = "published" !== c3.outcome;
                  if (tmp16) {
                    tmp16 = "not_deployed" !== c3.outcome;
                  }
                  if (!tmp16) {
                    let published = closure_0.published;
                    let addResult = published.add(c3.targetId);
                    let resettledWhilePublishing = closure_0.resettledWhilePublishing;
                    let deleteResult = resettledWhilePublishing.delete(c3.targetId);
                  }
                  c8 = 0;
                  continue;
                }
                if (closure_2.length > 0) {
                  closure_4 = [];
                  closure_4 = closure_2;
                  closure_3 = closure_2[Symbol.iterator]();
                  while (closure_3 !== undefined) {
                    c8 = 3;
                    c5 = tmp44;
                    let resettledWhilePublishing2 = closure_0.resettledWhilePublishing;
                    if (!resettledWhilePublishing2.delete(c5)) {
                      let arr = closure_4.push(c5);
                      let built = closure_0.built;
                      let deleteResult1 = built.delete(c5);
                    }
                    c8 = 0;
                    continue;
                  }
                  if (0 === closure_4.length) {
                    let tmp67 = closure_134_11(closure_0);
                  } else {
                    closure_0.phase = "updating";
                    let tmp61 = closure_134_9();
                  }
                  c10 = 3;
                  obj = { value: tmp62, done: true };
                  return obj;
                } else if (closure_1.some((outcome) => "failed" === outcome.outcome)) {
                  closure_0.phase = "publish_failed";
                  let tmp38 = closure_134_9();
                  c10 = 3;
                  return { value: "IconComponent", done: "IconComponent" };
                } else if (closure_0.callerSettledAfterBuild) {
                  let tmp34 = closure_134_10(closure_0.callerProjectId);
                } else {
                  closure_0.phase = "connecting";
                  let tmp31 = closure_134_9();
                }
              }
            }
          } else if (3 === tmp4) {
            c8 = 0;
            let tmp10 = closure_1;
            closure_1.return();
            throw set;
          } else {
            c8 = 0;
            closure_3.return();
            throw set;
          }
        }
        c10 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    }
  });
  return obj(...arguments);
};
function markTargetBuilt(built, projectId) {
  built = built.built;
  if (built.has(projectId)) {
    if (built.publishInFlight) {
      const resettledWhilePublishing = built.resettledWhilePublishing;
      resettledWhilePublishing.add(projectId);
    }
  } else {
    const built2 = built.built;
    built2.add(projectId);
    if (built.built.size >= built.targets.length) {
      if (built.publishAfterUpdate) {
        runAutoPublish(built);
      } else {
        built.phase = "connecting";
        notify();
      }
    }
  }
}
function handleTargetSettled(projectId) {
  projectId = projectId.projectId;
  if (null != projectId) {
    let nonce = null;
    if (typeof projectId.nonce === "number") {
      nonce = projectId.nonce;
    }
    const items = [];
    HermesBuiltin.arraySpread(items, map.values(), 0);
    const iter = items[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp9 = nextResult;
      if (nextResult.callerProjectId !== projectId) {
        let targets = tmp9.targets;
        if (targets.some((projectId) => projectId.projectId === projectId)) {
          let tmp17 = null != nonce;
          if (tmp17) {
            tmp17 = nonce < tmp9.startedAt;
          }
          if (!tmp17) {
            let tmp21 = markTargetBuilt(tmp9, projectId);
          }
        }
      } else if ("connecting" === tmp9.phase) {
        let tmp15 = clearRun(tmp9.callerProjectId);
      } else if ("publishing" === tmp9.phase) {
        tmp9.callerSettledAfterBuild = true;
      }
      continue;
    }
  }
}
const map = new Map();
let set = new Set();
let c8 = false;
let result = size.fileFinishedImporting("modules/conjure/app_build_request/conjureAppBuildProgress.tsx");

export function startConjureAppBuildProgress(set, mapped, publishProjectIds) {
  let set1;
  let tmp;
  let closure_0 = set;
  publishProjectIds = publishProjectIds.publishProjectIds;
  if (0 !== mapped.length) {
    const tmp26 = c8;
    if (!tmp26) {
      c8 = true;
      obj = DispatcherDefault;
      const subscription = obj.subscribe("CONJURE_TURN_SETTLED", handleTargetSettled);
      const obj2 = DispatcherDefault;
      const subscription1 = obj2.subscribe("CONJURE_TURN_NOTIFICATION", handleTargetSettled);
      const obj3 = DispatcherDefault;
      const subscription2 = obj3.subscribe("CONJURE_CHAT_TURN_FINISHED", handleTargetSettled);
    }
    let value = map.get(set);
    if (null != value) {
      let _clearTimeout = clearTimeout;
      clearTimeout(value.timer);
      obj4.delete(set);
      notify();
    }
    const obj5 = {
      callerProjectId: set,
      targets: mapped,
      publishAfterUpdate: tmp,
      publishProjectIds,
      startedAt: Date.now(),
      built: set,
      published: set1,
      resettledWhilePublishing: set2,
      phase: "updating",
      publishInFlight: false,
      callerSettledAfterBuild: false,
      timer: setTimeout(() => {
          const value = map.get(set);
          obj = map;
          const tmp = set;
          if (null != value) {
            const _clearTimeout = clearTimeout;
            clearTimeout(value.timer);
            obj.delete(tmp);
            notify();
          }
        }, 600000)
    };
    if (publishProjectIds == null) {
      publishProjectIds = null;
    }
    const _Date = Date;
    const _Set = Set;
    const self = this;
    const self2 = this;
    const _Set2 = Set;
    const self3 = this;
    const self4 = this;
    set = new Set();
    const _Set3 = Set;
    const self5 = this;
    const self6 = this;
    set1 = new Set();
    const _setTimeout = setTimeout;
    set2 = new Set();
    const result = obj4.set(set, obj5);
    notify();
  }
}
export function dismissConjureAppBuildProgress(projectId) {
  const value = map.get(projectId);
  obj = map;
  if (null != value) {
    const _clearTimeout = clearTimeout;
    clearTimeout(value.timer);
    obj.delete(projectId);
    notify();
  }
}
export function getConjureAppBuildProgress(arg0) {
  let targets;
  const value = map.get(arg0);
  let tmp2 = null;
  if (null != value) {
    obj = { phase: null, targetNames: targets.map(f120005) };
    ({ phase: obj.phase, targets } = value);
    tmp2 = obj;
  }
  return tmp2;
}
export function formatConjureAppBuildProgress(conjureAppBuildProgress) {
  const targetNames = conjureAppBuildProgress.targetNames;
  const joined = targetNames.join(", ");
  const phase = conjureAppBuildProgress.phase;
  if ("updating" === phase) {
    const intl4 = intl5.intl;
    const obj2 = { names: joined };
    return intl4.formatToPlainString(_modDef4451.OMUkXO, obj2);
  } else if ("publishing" === phase) {
    const intl3 = intl5.intl;
    const obj3 = { names: joined };
    return intl3.formatToPlainString(_modDef4451.sKTdqC, obj3);
  } else if ("connecting" === phase) {
    const intl2 = intl5.intl;
    return intl2.string(_modDef4451.DP2PAp);
  } else if ("publish_failed" === phase) {
    const intl = intl5.intl;
    obj = { names: joined };
    return intl.formatToPlainString(_modDef4451.lIpyky, obj);
  }
}
export function useConjureAppBuildProgress(projectId) {
  let closure_1;
  let first;
  let closure_0 = projectId;
  [first, closure_1] = react.useState(() => {
    let targets;
    const value = map.get(projectId);
    let tmp2 = null;
    if (null != value) {
      obj = { phase: null, targetNames: targets.map(f120005) };
      ({ phase: obj.phase, targets } = value);
      tmp2 = obj;
    }
    return tmp2;
  });
  const items = [projectId];
  const effect = react.useEffect(() => {
    let targets;
    function sync() {
      let targets;
      const value = map.get(sync);
      let tmp3 = null;
      const tmp = closure_1_1;
      if (null != value) {
        obj = { phase: null, targetNames: targets.map(f120005) };
        ({ phase: obj.phase, targets } = value);
        tmp3 = obj;
      }
      tmp(tmp3);
    }
    let tmp = closure_1;
    let value = map.get(sync);
    let tmp3 = null;
    if (null != value) {
      obj = { phase: null, targetNames: targets.map(f120005) };
      ({ phase: obj.phase, targets } = value);
      tmp3 = obj;
    }
    tmp(tmp3);
    set.add(sync);
    return () => {
      set.delete(sync);
    };
  }, items);
  return first;
}
