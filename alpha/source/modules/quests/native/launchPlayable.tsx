// Module ID: 17472
// Function ID: 17473
// Name: launchPlayable
// Dependencies: [5, 2172, 5500, 502, 17327, 5501, 3, 5482, 17473, 1114, 9997, 10002, 7738, 13275, 7921, 9992, 2]
// Exports: default

// Module 17472 (launchPlayable)
import LoggerDefault from "Logger" /* 3 */;
import RootNavigationRef from "RootNavigationRef" /* 5482 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ApplicationStore from "ApplicationStore" /* 2172 */;
import FramesStore from "FramesStore" /* 5500 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import PlayableStore from "PlayableStore" /* 17327 */;
import FramesConstants from "FramesConstants" /* 5501 */;
import size from "module_2" /* 2 */;

let c2, c3, c4, c6, c7, c8, closure_2;

let c9;
let metroImportAll;
let obj = function _launchPlayable() {
  obj = _asyncToGenerator(async (arg0, value, arg2) => {
    let closure_1;
    let tmp;
    function focusExistingRoute(id) {
      let found;
      obj = closure_1_0(closure_1_2[7]);
      const rootNavigationRef = obj.getRootNavigationRef();
      if (rootNavigationRef != null) {
        const routes = rootNavigationRef.getRootState().routes;
        found = routes.find((name) => "playable-game" === name.name);
      }
      if (null != rootNavigationRef) {
        if (null != found) {
          const params = found.params;
          if (params.playableId === id) {
            rootNavigationRef.navigate("playable-game", params);
          }
          return true;
        }
      }
      return false;
    }
    function startPlayableFrame() {
      return closure_1_9(...arguments);
    }
    let closure_0 = arg0;
    if (c8 === 2) {
      c8 = 3;
      const str = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else {
      const flag = true;
      const str2 = "Playable launch failed";
      const str3 = "playable-game";
      if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let frameId;
        let user;
        try {
          let closure_4;
          let closure_3;
          let isStale;
          let message;
          let cleanUpFrame;
          let rootNavigationRef;
          c8 = 2;
          const tmp4 = c7;
          if (0 === c7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              let obj4 = { value, done: true };
              return obj4;
            } else {
              closure_4 = tmp;
              closure_3 = tmp4;
              id = undefined;
              user = undefined;
              frameId = undefined;
              isStale = undefined;
              message = undefined;
              obj = function _startPlayableFrame() {
                obj = closure_2_3(function*(arg0, value) {
                  let launchedPlayableForFrame;
                  let obj12;
                  let obj14;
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
                      let frame;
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
                          frame = undefined;
                          value = undefined;
                          closure_2 = undefined;
                          if (null == c4.getApplication(closure_2_0.applicationId)) {
                            const items = [closure_2_0.applicationId];
                            c3 = 1;
                            c4 = 1;
                            const obj8 = { value: obj12.fetchApplications(items, false), done: false };
                            obj12 = value(c2[12]);
                            return obj8;
                          }
                        }
                      } else if (1 === c3) {
                        if (arg0 === 1) {
                          c4 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c4 = 3;
                          const obj9 = { value, done: true };
                          return obj9;
                        }
                      } else if (2 === c3) {
                        c2 = 0;
                        c4 = 3;
                        return { value: null, done: true };
                      } else if (arg0 === 1) {
                        c4 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c2 = 0;
                        c4 = 3;
                        const obj11 = { value, done: true };
                        return obj11;
                      } else {
                        closure_2 = value;
                        let tmp9 = null;
                        if (null != user.getFrame(closure_2)) {
                          tmp9 = closure_2;
                        }
                        c2 = 0;
                        c4 = 3;
                        obj = { value: tmp9, done: true };
                        return obj;
                      }
                      if (closure_129_7()) {
                        c4 = 3;
                        return { value: null, done: true };
                      } else {
                        const obj4 = frame(c2[13]);
                        if (obj4.canLaunchContextlessFrame(c4.getApplication(closure_129_0.applicationId))) {
                          frame = user.getFrame(closure_1_9(closure_129_0.applicationId, surface));
                          let tmp27 = null != frame;
                          if (tmp27) {
                            launchedPlayableForFrame = launchedPlayableForFrame.getLaunchedPlayableForFrame(frame.id);
                            id = undefined;
                            if (launchedPlayableForFrame != null) {
                              id = launchedPlayableForFrame.id;
                            }
                            tmp27 = id !== closure_129_0.id;
                          }
                          if (tmp27) {
                            const obj5 = frame(c2[14]);
                            obj5.leaveFrame(frame.id);
                          }
                          const obj6 = frame(c2[8]);
                          closure_129_5.id = obj6.recordPlayableLaunch(closure_129_0, closure_129_2);
                          const obj13 = { applicationId: closure_129_0.applicationId, surface, analyticsContext: obj14 };
                          obj14 = { isStart: true, analyticsLocations: closure_129_1 };
                          const obj7 = value(c2[15]);
                          value = obj7.launchFrame(obj13);
                          const obj10 = value(c2[15]);
                          obj10.demoteMainFrame(closure_1_9(closure_129_0.applicationId, surface));
                          c2 = 1;
                          c3 = 3;
                          c4 = 1;
                          const obj15 = { value, done: false };
                          return obj15;
                        } else {
                          const _Error = Error;
                          const self = this;
                          const self2 = this;
                          const error = new Error("Application cannot launch a contextless frame");
                          throw error;
                        }
                      }
                    } catch (tmp64) {
                      if (0 === c2) {
                        c4 = 3;
                        throw tmp64;
                      } else {
                        c3 = 2;
                      }
                    }
                  }
                });
                return obj(...arguments);
              };
              cleanUpFrame = function cleanUpFrame() {
                const isPendingLaunchResult = null != user.id && closure_2_7.isPendingLaunch(tmp.id);
                if (isPendingLaunchResult) {
                  obj = closure_2_0(closure_2_2[8]);
                  const result = obj.completePlayableLaunch(tmp.id, { success: false });
                }
                user.id = null;
                const tmp7 = null != c6 && null != closure_2_5.getFrame(c6);
                if (tmp7) {
                  const obj2 = closure_2_0(closure_2_2[14]);
                  obj2.leaveFrame(c6);
                }
                c6 = null;
              };
              let obj11 = RootNavigationRef;
              rootNavigationRef = obj11.getRootNavigationRef();
              id = id.getId();
              const tmp100 = c11;
              const tmp93 = closure_0;
              if (!tmp100) {
                if (null != id) {
                  if (null != rootNavigationRef) {
                    if (rootNavigationRef.isReady()) {
                      if (!focusExistingRoute(tmp93.id)) {
                        user = { id: null };
                        isStale = function isStale() {
                          let tmp = id.getId() !== id || !rootNavigationRef.isReady();
                          if (!tmp) {
                            tmp = null != user.id && !closure_2_7.isPendingLaunch(tmp3.id);
                            const tmp5 = null != user.id && !closure_2_7.isPendingLaunch(tmp3.id);
                          }
                          if (!tmp) {
                            tmp = null != c6 && null == closure_2_5.getFrame(c6);
                            const tmp9 = null != c6 && null == closure_2_5.getFrame(c6);
                          }
                          return tmp;
                        };
                        c11 = true;
                        frameId = 2;
                        c7 = 3;
                        c8 = 1;
                        let obj5 = { value: startPlayableFrame(), done: false };
                        return obj5;
                      }
                    }
                  }
                }
              }
            }
          } else if (1 === tmp4) {
            frameId = 0;
            cleanUpFrame();
            c11 = false;
            throw user;
          } else if (2 === tmp4) {
            frameId = 1;
            let closure_11 = user;
            if (isStale()) {
              frameId = 0;
              cleanUpFrame();
              c11 = false;
              c8 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            } else {
              logger.error("Playable launch failed", closure_11);
              cleanUpFrame();
              const intl = closure_132_0(closure_132_2[9]).intl;
              message = intl.string(closure_132_0(closure_132_2[9]).t["IOy+I5"]);
              const tmp64 = closure_3;
              frameId = 3;
              let obj6 = closure_132_0(closure_132_2[10]);
              c7 = 6;
              c8 = 1;
              let obj7 = { value: obj6.getActivityLaunchErrorInfo(closure_11, closure_0.applicationId), done: false };
              return obj7;
            }
          } else {
            if (3 === tmp4) {
              if (arg0 === 1) {
                c8 = 3;
                throw value;
              } else if (arg0 === 2) {
                frameId = 0;
                const tmp48 = cleanUpFrame();
                c11 = false;
                c8 = 3;
                let obj8 = { value, done: true };
                return obj8;
              } else {
                frameId = value;
                if (null != frameId) {
                  if (null != user.id) {
                    if (!isStale()) {
                      let tmp27 = closure_132_0;
                      let obj2 = closure_132_0(closure_132_2[8]);
                      let obj9 = { success: true, frameId };
                      let result = obj2.completePlayableLaunch(user.id, obj9);
                      user.id = null;
                      let obj10 = { frameId, playableId: closure_0.id };
                      const navigateResult = rootNavigationRef.navigate("playable-game", obj10);
                      frameId = 1;
                    }
                  }
                }
                frameId = 0;
                const tmp44 = cleanUpFrame();
                c11 = false;
                c8 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
            } else if (4 === tmp4) {
              frameId = 4;
              if (!isStale()) {
                const tmp24 = closure_132_1(closure_132_2[11])(message);
              }
              frameId = 1;
            } else if (5 === tmp4) {
              frameId = 1;
              let closure_12 = user;
              logger.error("Failed to show playable launch error", closure_12);
            } else if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              frameId = 0;
              let tmp7 = closure_4;
              let tmp9 = cleanUpFrame();
              c11 = false;
              c8 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              let tmp5 = closure_3;
              message = value.message;
              frameId = 1;
            }
            frameId = 0;
            const tmp40 = cleanUpFrame();
            c11 = false;
          }
          c8 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp80) {
          user = tmp80;
          if (0 === frameId) {
            c8 = 3;
            throw tmp80;
          } else if (1 === frameId) {
            c7 = 1;
          } else if (2 === frameId) {
            c7 = 2;
          } else if (3 === frameId) {
            c7 = 4;
          } else {
            c7 = 5;
          }
        }
      }
    }
  });
  return obj(...arguments);
};
({ MAIN_SURFACE: metroImportAll, makeFrameId: c9 } = FramesConstants);
const tmp3 = new LoggerDefault("launchPlayable");
let closure_10 = tmp3;
let c11 = false;
let result = size.fileFinishedImporting("modules/quests/native/launchPlayable.tsx");

export default function launchPlayable() {
  return obj(...arguments);
};
