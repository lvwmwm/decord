// Module ID: 19553
// Function ID: 19554
// Name: publishConjureChanges
// Dependencies: [5, 19554, 560, 7986, 11074, 19556, 19557, 19558, 1114, 4499, 2]
// Exports: publishConjureChanges, useConjurePublishStarting

// Module 19553 (publishConjureChanges)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ConjurePendingViewPlacementStore from "ConjurePendingViewPlacementStore" /* 19554 */;
import module_560 from "module_560" /* 560 */;
import size from "module_2" /* 2 */;

let _null, appChannelRenames, c2, c5, c8, closure_11, closure_6, closure_9, removedAppChannelIds;

function setConjurePublishStarting(arg0, arg1) {
  let closure_0 = arg0;
  let closure_1 = arg1;
  closure_5.setState((startingProjectIds) => {
    startingProjectIds = new Set(startingProjectIds.startingProjectIds);
    if (closure_1) {
      startingProjectIds.add(closure_0);
    } else {
      startingProjectIds.delete(closure_0);
    }
    return { startingProjectIds };
  });
}
function isConjurePublishStarting(c0) {
  const startingProjectIds = closure_5.getState().startingProjectIds;
  return startingProjectIds.has(c0);
}
let obj = function _publishConjureChanges() {
  obj = _asyncToGenerator(async (arg0, arg1) => {
    let closure_0 = arg0;
    let platform = arg1;
    let c13 = 0;
    let c14 = 0;
    let c12 = 0;
    const iter = (async (arg0, value) => {
      let c0;
      let c1;
      function allowBotPermissions(c0, c4) {
        const f148989 = (arg0, arg1) => {
          const timeout = setTimeout(() => {
            const error = new Error("Timed out allowing bot permissions");
            return closure_0(error);
          }, 20000);
        };
        const items = [, ];
        obj = closure_1_0(closure_1_2[3]);
        items[0] = obj.approveConjureBotPermissions(c0, c4);
        items[1] = new Promise(f148989);
        new Promise(f148989);
        const raceResult = race(items);
        return raceResult.finally(() => clearTimeout(closure_0));
      }
      if (c14 === 2) {
        c14 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          let conjurePublishChangesInput;
          let result2;
          let conjurePublishChannelRenames;
          let renames2;
          c14 = 2;
          if (0 === c13) {
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c14 = 3;
              return { value, done: true };
            } else {
              closure_9 = tmp4;
              c0 = undefined;
              platform = undefined;
              c2 = undefined;
              ({ projectId: c0, publishOptions: c1, entryPoint: c2 } = closure_0);
              _null = closure_1;
              conjurePublishChangesInput = undefined;
              closure_5 = undefined;
              result2 = undefined;
              removedAppChannelIds = undefined;
              conjurePublishChannelRenames = undefined;
              renames2 = undefined;
              appChannelRenames = undefined;
              c13 = 1;
              c14 = 1;
              return { value: "formatToPlainString", done: null };
            }
          } else {
            if (1 === c13) {
              if (arg0 === 1) {
                c14 = 3;
                throw value;
              } else if (arg0 === 2) {
                c14 = 3;
                return { value, done: true };
              } else if (!closure_138_7(c0)) {
                const obj4 = closure_138_0(closure_138_2[4]);
                if (!obj4.isConjureProjectPublishing(c0)) {
                  conjurePublishChangesInput = null;
                  if (null == _null) {
                    const obj5 = closure_138_0(closure_138_2[5]);
                    conjurePublishChangesInput = obj5.readConjurePublishChangesInput(c0);
                  }
                  if (null != _null) {
                    let tmp60;
                    if ("pendingBotPermissions" in _null) {
                      const pendingBotPermissions = _null.pendingBotPermissions;
                      let c3 = pendingBotPermissions;
                      if (pendingBotPermissions == null) {
                        c3 = null;
                      }
                      tmp60 = c3;
                    }
                    closure_5 = tmp60;
                    if (null != _null) {
                      if ("viewPlacement" in _null) {
                        const viewPlacement = _null.viewPlacement;
                        c5 = viewPlacement;
                        if (viewPlacement == null) {
                          c5 = null;
                        }
                        result2 = c5;
                      }
                      removedAppChannelIds = undefined;
                      if (_null != null) {
                        removedAppChannelIds = _null.removedAppChannelIds;
                      }
                      let mapped = removedAppChannelIds;
                      if (removedAppChannelIds == null) {
                        let views;
                        const conjureViewPlacementForMissingViews = closure_138_0(closure_138_2[6]).conjureViewPlacementForMissingViews;
                        closure_138_0(closure_138_2[6]);
                        if (conjurePublishChangesInput != null) {
                          const status = conjurePublishChangesInput.status;
                          if (status != null) {
                            views = status.views;
                          }
                        }
                        const result = conjureViewPlacementForMissingViews(views);
                        mapped = undefined;
                        if (result != null) {
                          const appChannels = result.dropped.appChannels;
                          mapped = appChannels.map((id) => id.id);
                        }
                      }
                      closure_6 = mapped;
                      if (mapped == null) {
                        closure_6 = [];
                      }
                      removedAppChannelIds = closure_6;
                      let renames;
                      if (_null != null) {
                        renames = _null.renames;
                      }
                      if (undefined !== renames) {
                        conjurePublishChannelRenames = { renames: _null.renames, blocked: false };
                        const obj9 = { renames: _null.renames, blocked: false };
                      } else {
                        const obj6 = closure_138_0(closure_138_2[7]);
                        conjurePublishChannelRenames = obj6.readConjurePublishChannelRenames(c0);
                      }
                      renames2 = conjurePublishChannelRenames.renames;
                      if (!conjurePublishChannelRenames.blocked) {
                        appChannelRenames = renames2;
                        closure_138_6(c0, true);
                        c12 = 2;
                        if (null != closure_5) {
                          c12 = 3;
                          c13 = 5;
                          c14 = 1;
                          const obj10 = { value: allowBotPermissions(c0, closure_5), done: false };
                          return obj10;
                        } else {
                          const obj8 = closure_138_0(closure_138_2[7]);
                          const result1 = obj8.clearConjurePublishChannelEdits(c0);
                          const runConjurePublishAction = closure_138_0(closure_138_2[4]).runConjurePublishAction;
                          const tmp125 = closure_138_0(closure_138_2[4]);
                          if (null != result2) {
                            let tmp135 = null != result2;
                            if (tmp135) {
                              tmp135 = { viewMounts: result2, removedAppChannelIds };
                              const obj11 = { viewMounts: result2, removedAppChannelIds };
                            }
                            const merged = Object.assign(tmp135);
                            let tmp144 = null != appChannelRenames;
                            if (tmp144) {
                              tmp144 = { appChannelRenames };
                              const obj13 = { appChannelRenames };
                            }
                            const merged1 = Object.assign(tmp144);
                          }
                          c13 = 6;
                          c14 = 1;
                          const obj14 = { value: runConjurePublishAction(c0, c2, platform, tmp132), done: false };
                          return obj14;
                        }
                      }
                    }
                    let project;
                    const conjurePublishChangesPlacement = closure_138_0(closure_138_2[5]).conjurePublishChangesPlacement;
                    closure_138_0(closure_138_2[5]);
                    if (conjurePublishChangesInput != null) {
                      project = conjurePublishChangesInput.project;
                    }
                    c4 = project;
                    if (project == null) {
                      c4 = null;
                    }
                    let status1;
                    const tmp74 = c4;
                    if (conjurePublishChangesInput != null) {
                      status1 = conjurePublishChangesInput.status;
                    }
                    c8 = status1;
                    if (status1 == null) {
                      c8 = null;
                    }
                    result2 = conjurePublishChangesPlacement(tmp74, c8, closure_138_4.getPending(c0));
                  }
                  let prop;
                  if (conjurePublishChangesInput != null) {
                    prop = conjurePublishChangesInput.pendingBotPermissions;
                  }
                  c2 = prop;
                  if (prop == null) {
                    c2 = null;
                  }
                  tmp60 = c2;
                }
              }
            } else if (2 === c13) {
              c12 = 0;
              closure_138_6(c0, false);
              throw closure_11;
            } else {
              if (3 === c13) {
                c12 = 1;
              } else if (4 === c13) {
                platform = platform.platform;
                const showError = platform.showError;
                const intl = closure_138_0(closure_138_2[8]).intl;
                showError(intl.string(closure_138_1(closure_138_2[9])["Cf+Xxg"]));
                c12 = 0;
                closure_138_6(c0, false);
                c14 = 3;
                return { value: undefined, done: true };
              } else if (5 === c13) {
                if (arg0 === 1) {
                  c14 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c12 = 0;
                  closure_138_6(c0, false);
                  c14 = 3;
                  return { value, done: true };
                } else {
                  c12 = 2;
                }
              } else if (arg0 === 1) {
                c14 = 3;
                throw value;
              } else if (arg0 === 2) {
                c12 = 0;
                closure_138_6(c0, false);
                c14 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                c12 = 1;
              }
              c12 = 0;
              closure_138_6(c0, false);
            }
            c14 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp158) {
          closure_11 = tmp158;
          if (0 === c12) {
            c14 = 3;
            throw tmp158;
          } else if (1 === c12) {
            c13 = 2;
          } else if (2 === c12) {
            c13 = 3;
          } else {
            c13 = 4;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
let closure_5 = module_560.create(() => {
  obj = { startingProjectIds: new Set() };
  new Set();
  return obj;
});
let result = size.fileFinishedImporting("modules/conjure/publish/publishConjureChanges.tsx");

export { setConjurePublishStarting };
export { isConjurePublishStarting };
export function useConjurePublishStarting(id) {
  let closure_0 = id;
  return closure_5((startingProjectIds) => {
    let hasItem = null != closure_0;
    if (hasItem) {
      startingProjectIds = startingProjectIds.startingProjectIds;
      hasItem = startingProjectIds.has(tmp);
    }
    return hasItem;
  });
}
export function publishConjureChanges() {
  return obj(...arguments);
}
