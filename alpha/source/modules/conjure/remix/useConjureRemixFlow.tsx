// Module ID: 11343
// Function ID: 11344
// Name: useConjureRemixFlow
// Dependencies: [32, 5, 19, 5399, 502, 5262, 5552, 8066, 1114, 4499, 11024, 7990, 11042, 5490, 8030, 11344, 11345, 11346, 11352, 11353, 11354, 572, 2]
// Exports: default

// Module 11343 (useConjureRemixFlow)
import intl6 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7990 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import react_mod from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import GuildStore from "GuildStore" /* 5262 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjureRemixStore from "ConjureRemixStore" /* 8066 */;
import size from "module_2" /* 2 */;

let _null, appChannelId, c5, ref2, str, title;

function progressSubtitle(arg0, arg1, server) {
  let stringResult1;
  if ("convert" === arg0) {
    let stringResult;
    if (null == arg1) {
      const intl5 = intl6.intl;
      stringResult = intl5.string(_modDef4499["2TH5KD"]);
    } else if (null != server) {
      const intl4 = intl6.intl;
      obj = { server };
      stringResult = intl4.formatToPlainString(_modDef4499["ic4+9u"], obj);
    } else {
      const intl3 = intl6.intl;
      stringResult = intl3.string(_modDef4499["5hZZcU"]);
    }
    stringResult1 = stringResult;
  } else if ("customize" === arg0) {
    const intl2 = intl6.intl;
    stringResult1 = intl2.string(_modDef4499.nPHAZU);
  } else {
    const intl = intl6.intl;
    stringResult1 = intl.string(_modDef4499.qjLk8X);
  }
  return stringResult1;
}
function stepLabels(arg0) {
  let stringResult;
  let tmp5;
  let tmp6;
  if ("convert" === arg0) {
    const intl3 = intl6.intl;
    stringResult = intl3.string(_modDef4499.OiqZcK);
    tmp5 = importDefault;
    tmp6 = require;
  } else if ("customize" === arg0) {
    const intl2 = intl6.intl;
    stringResult = intl2.string(_modDef4499.f18FQe);
    tmp5 = importDefault;
    tmp6 = require;
  } else {
    const intl = intl6.intl;
    stringResult = intl.string(_modDef4499.ZunhKb);
    tmp5 = importDefault;
    tmp6 = require;
  }
  const intl4 = tmp6(1114).intl;
  const items = [intl4.string(tmp5(4499).hnnqud), , ];
  const intl5 = tmp6(1114).intl;
  items[1] = intl5.string(tmp5(4499).b4zSWD);
  items[2] = stringResult;
  return items;
}
function waitForRemixSetup(projectId) {
  let obj3;
  let resolved;
  obj = ConjureRemixStore;
  let failure = ConjureRemixStore.getFailure(projectId);
  if (null != failure) {
    let obj2 = { ok: false, reason: failure };
    obj3 = obj2;
  } else if (obj.isSetupCompleted(projectId)) {
    obj3 = { ok: true };
  } else {
    obj3 = null;
    if (!obj.isStarting(projectId)) {
      obj3 = null;
      if (null == obj.getSetupStartedAt(projectId)) {
        let tmp2 = ConjureProjectStore;
        let integrationStatus = ConjureProjectStore.getIntegrationStatus(projectId);
        let preview_ready;
        if (integrationStatus != null) {
          preview_ready = integrationStatus.preview_ready;
        }
        obj3 = null;
        if (true === preview_ready) {
          obj3 = { ok: true };
        }
      }
    }
  }
  if (null != obj3) {
    resolved = Promise.resolve(obj3);
  } else {
    const tmp5 = globalThis;
    const self = this;
    const self2 = this;
    resolved = new Promise((projectId) => {
      obj = ConjureRemixStore;
      let c1 = null != ConjureRemixStore.getSetupStartedAt(projectId);
      function done(arg0) {

      }
      let num = 45000;
      let _setTimeout = setTimeout;
      if (!c1) {
        let tmp = projectId;
        num = projectId(dependencyMap[10]).CONJURE_REMIX_STARTING_MAX_MS;
      }
      let closure_3 = _setTimeout(() => {
        if (typeof done === "function") {
          const _clearTimeout = clearTimeout;
          obj = { ok: true };
          clearTimeout(closure_3);
          ConjureRemixStore.removeChangeListener(check);
          ConjureProjectStore.removeChangeListener(check);
          projectId(obj);
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      }, num);
      function check() {
        let timeout;
        let tmp = c1;
        if (!tmp) {
          tmp = null == ConjureRemixStore.getSetupStartedAt(projectId);
        }
        if (!tmp) {
          c1 = true;
          let _clearTimeout = clearTimeout;
          clearTimeout(timeout);
          const _setTimeout = setTimeout;
          timeout = setTimeout(() => {
            if (typeof done === "function") {
              const _clearTimeout = clearTimeout;
              obj = { ok: true };
              clearTimeout(closure_1_3);
              ConjureRemixStore.removeChangeListener(check);
              ConjureProjectStore.removeChangeListener(check);
              projectId(obj);
            } else {
              throw new TypeError("Trying to call a non-function");
            }
          }, 45000);
        }
        const failure = closure_1_10.getFailure(projectId);
        if (null != failure) {
          obj = { ok: false, reason: failure };
          const obj2 = { ok: false, reason: failure };
        } else if (closure_1_10.isSetupCompleted(projectId)) {
          obj = { ok: true };
        } else {
          obj = null;
          if (!closure_1_10.isStarting(projectId)) {
            obj = null;
            if (null == closure_1_10.getSetupStartedAt(projectId)) {
              integrationStatus = integrationStatus.getIntegrationStatus(tmp8);
              let preview_ready;
              if (integrationStatus != null) {
                preview_ready = integrationStatus.preview_ready;
              }
              obj = null;
              if (true === preview_ready) {
                obj = { ok: true };
              }
            }
          }
        }
        if (null != obj) {
          if (typeof done === "function") {
            const _clearTimeout2 = clearTimeout;
            clearTimeout(timeout);
            ConjureRemixStore.removeChangeListener(check);
            ConjureProjectStore.removeChangeListener(check);
            projectId(obj);
          } else {
            throw new TypeError("Trying to call a non-function");
          }
        }
      }
      obj.addChangeListener(check);
      ConjureProjectStore.addChangeListener(check);
    });
  }
  return resolved;
}
function waitForPersonalProjectLive(arg0, arg1) {
  let resolved;
  let closure_0 = arg0;
  let c1 = true;
  let project = ConjureProjectStore.getProject(arg0);
  let tmp2 = null;
  if (null != project) {
    let supported_surfaces = project.supported_surfaces;
    let num;
    if (supported_surfaces != null) {
      num = supported_surfaces.length;
    }
    if (num == null) {
      num = 0;
    }
    let tmp3 = null;
    if (num > 0) {
      tmp3 = project;
    }
    tmp2 = tmp3;
  }
  if (null != tmp2) {
    resolved = Promise.resolve(tmp2);
  } else {
    const self = this;
    const self2 = this;
    resolved = new Promise((arg0) => {
      let closure_2;
      closure_0 = arg0;
      function check() {
        const tmp = closure_0;
        if (null == ConjureRemixStore.getFailure(closure_0)) {
          project = project.getProject(tmp);
          let tmp13 = null;
          if (null != project) {
            let tmp15;
            const tmp14 = c1;
            if (!tmp14) {
              tmp15 = project;
            } else {
              const supported_surfaces = project.supported_surfaces;
              let num;
              if (supported_surfaces != null) {
                num = supported_surfaces.length;
              }
              if (num == null) {
                num = 0;
              }
              tmp15 = null;
            }
            tmp13 = tmp15;
          }
          if (null != tmp13) {
            const _clearTimeout2 = clearTimeout;
            clearTimeout(closure_2);
            ConjureProjectStore.removeChangeListener(check);
            ConjureRemixStore.removeChangeListener(check);
            closure_0(tmp13);
          }
        } else {
          const _clearTimeout = clearTimeout;
          clearTimeout(closure_2);
          ConjureProjectStore.removeChangeListener(check);
          ConjureRemixStore.removeChangeListener(check);
          closure_0(null);
        }
      }
      const timeout = setTimeout(() => {
        project = ConjureProjectStore.getProject(closure_0);
        obj = ConjureProjectStore;
        if (project == null) {
          project = null;
        }
        clearTimeout(closure_2);
        obj.removeChangeListener(check);
        ConjureRemixStore.removeChangeListener(check);
        closure_0(project);
      }, 15000);
      ConjureProjectStore.addChangeListener(check);
      ConjureRemixStore.addChangeListener(check);
    });
  }
  return resolved;
}
let obj = function _preparePersonalCopyLive() {
  obj = _asyncToGenerator(async (arg0, arg1, arg2) => {
    let closure_5;
    let closure_0 = arg0;
    let supported_surfaces = arg1;
    let closure_2 = arg2;
    let c7 = 0;
    let c8 = 0;
    let c6 = 0;
    return (async (arg0, value, arg2) => {
      let id;
      let obj10;
      let obj4;
      if (c8 === 2) {
        c8 = 3;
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
          let tmp;
          let sameAccount;
          c8 = 2;
          if (0 === c7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              return { value, done: true };
            } else {
              closure_4 = undefined;
              tmp = undefined;
              sameAccount = function sameAccount() {
                return id.getId() === closure_2;
              };
              c6 = 1;
              c7 = 2;
              c8 = 1;
              const obj6 = { value: obj10.getProject(closure_0), done: false };
              obj10 = ConjureActionCreators;
              return obj6;
            }
          } else {
            if (1 === c7) {
              c6 = 0;
            } else {
              if (2 === c7) {
                if (arg0 === 1) {
                  c8 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c6 = 0;
                  c8 = 3;
                  return { value, done: true };
                } else {
                  c6 = 0;
                }
              } else if (3 === c7) {
                if (arg0 === 1) {
                  c8 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c8 = 3;
                  return { value, done: true };
                } else {
                  tmp = value;
                  let hasProfileWidgetResult = sameAccount() && closure_4 && null != tmp;
                  if (hasProfileWidgetResult) {
                    const obj3 = closure_133_0(closure_133_2[12]);
                    hasProfileWidgetResult = obj3.hasProfileWidget(tmp);
                  }
                  if (hasProfileWidgetResult) {
                    const ignoreErrors = closure_133_0(closure_133_2[13]).ignoreErrors;
                    closure_133_0(closure_133_2[13]);
                    c7 = 4;
                    c8 = 1;
                    const obj11 = { value: ignoreErrors(obj4.fetchWidgetConfigs(tmp.application_id, { force: true })), done: false };
                    obj4 = closure_133_0(closure_133_2[14]);
                    return obj11;
                  }
                }
              } else if (arg0 === 1) {
                c8 = 3;
                throw value;
              } else if (arg0 === 2) {
                c8 = 3;
                return { value, done: true };
              } else if (sameAccount()) {
                obj = closure_133_0(closure_133_2[12]);
                const result = obj.setConjureCopyWidgetOffered(tmp.application_id, true);
              }
              c8 = 3;
              return { value: "JSON", done: null };
            }
            if (sameAccount()) {
              const obj8 = closure_133_0(closure_133_2[12]);
              closure_4 = obj8.hasProfileWidget(supported_surfaces);
              const tmp37 = closure_4;
              if (!tmp37) {
                supported_surfaces = supported_surfaces.supported_surfaces;
                let length;
                if (supported_surfaces != null) {
                  length = supported_surfaces.length;
                }
                c3 = length;
                if (length == null) {
                  c3 = 0;
                }
              }
              c7 = 3;
              c8 = 1;
              const obj13 = { value: closure_133_14(closure_0, true), done: false };
              return obj13;
            }
          }
        } catch (tmp51) {
          if (0 === c6) {
            c8 = 3;
            throw tmp51;
          } else {
            c7 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _watchConversionAfterSetup() {
  obj = _asyncToGenerator(async (arg0, value, arg2) => {
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        let ok;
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
            let closure_4 = tmp;
            ok = undefined;
            c5 = 1;
            c6 = 1;
            const obj4 = { value: waitForRemixSetup(closure_0), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          ok = value;
          if (closure_132_7.getId() === closure_2) {
            ok = ok.ok;
            obj = closure_132_0(closure_132_2[15]);
            if (ok) {
              obj.watchConjureMoveTurn(closure_0, closure_1);
            } else {
              const result = obj.cancelConjureMoveSettling(closure_0);
            }
          }
          c6 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp21) {
        c6 = 3;
        throw tmp21;
      }
    }
  });
  return obj(...arguments);
};
let _slicedToArray = _slicedToArray_mod;
let _asyncToGenerator = _asyncToGenerator_mod;
let react = react_mod;
let result = size.fileFinishedImporting("modules/conjure/remix/useConjureRemixFlow.tsx");

export default function useConjureRemixFlow(remix) {
  let first;
  remix = remix.remix;
  const onComplete = remix.onComplete;
  const handoffDelayMs = remix.handoffDelayMs;
  _slicedToArray = undefined;
  react = undefined;
  [first, _slicedToArray] = react.useState({ kind: "form" });
  _asyncToGenerator = react.useRef(true);
  react = react.useRef(false);
  let closure_6 = react.useRef(null);
  let closure_7 = react.useRef(onComplete);
  const items = [onComplete];
  const effect = react.useEffect(() => {
    closure_7.current = onComplete;
  }, items);
  const effect1 = react.useEffect(() => {
    let ref;
    closure_4.current = true;
    return () => {
      let intl;
      let obj2;
      closure_1_4.current = false;
      const current = ref.current;
      if (null != current) {
        obj = { text: intl.formatToPlainString(onComplete(handoffDelayMs[9]).w7iwYY, obj2), variant: "default" };
        const showConjureCopyToast = remix(handoffDelayMs[16]).showConjureCopyToast;
        remix(handoffDelayMs[16]);
        intl = remix(handoffDelayMs[8]).intl;
        obj2 = { projectName: current };
        showConjureCopyToast(obj);
      }
    };
  }, []);
  const useCallback = react.useCallback;
  let closure_0 = _asyncToGenerator(async (arg0) => {
    closure_0 = arg0;
    let c8 = 0;
    let c9 = 0;
    let c7 = 0;
    let iter = (async (arg0, value) => {
      let c0;
      let c2;
      let c3;
      let c4;
      let intl;
      let obj42;
      let obj44;
      function watchConversionAfterSetup(projectId, arg1, arg2) {
        return closure_1_16(...arguments);
      }
      function preparePersonalCopyLive(projectId, c0, arg2) {
        return title(...arguments);
      }
      if (c9 === 2) {
        c9 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          let isMounted;
          let name;
          let closure_10;
          let closure_11;
          let closure_12;
          let closure_14;
          let closure_19;
          let closure_21;
          let closure_25;
          let str2;
          let closure_28;
          let sameAccount;
          let num = 2;
          c9 = 2;
          const tmp4 = c8;
          if (0 === c8) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c9 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              c0 = undefined;
              c1 = undefined;
              _null = undefined;
              c3 = undefined;
              c4 = undefined;
              ({ source: c0, serverId: c1, name: c2, changes: c3, autoUpdates: c4 } = closure_0);
              ref = undefined;
              isMounted = undefined;
              name = undefined;
              closure_10 = undefined;
              closure_11 = undefined;
              closure_12 = undefined;
              closure_14 = undefined;
              title = undefined;
              value = undefined;
              projectId = undefined;
              closure_19 = undefined;
              closure_21 = undefined;
              project = undefined;
              appChannelId = undefined;
              closure_25 = undefined;
              str = undefined;
              str2 = undefined;
              closure_28 = undefined;
              sameAccount = function sameAccount() {
                return sameAccount.getId() === closure_5;
              };
              c8 = 1;
              c9 = 1;
              return { value: "formatToPlainString", done: true };
            }
          } else {
            let updatePhase;
            let setStep;
            let finishAndHandoff;
            if (1 === tmp4) {
              if (arg0 === 1) {
                c9 = 3;
                throw value;
              } else if (arg0 === 2) {
                c9 = 3;
                let obj5 = { value, done: true };
                return obj5;
              } else if (ref.current) {
                c9 = 3;
                return { value: null, done: true };
              } else {
                let obj8;
                ref.current = true;
                ref = id.getId();
                isMounted = function isMounted() {
                  return _undefined3.current;
                };
                projectId = null;
                ref2 = 1;
                updatePhase = function updatePhase(arg0) {
                  if (typeof isMounted === "function") {
                    if (ref.current) {
                      closure_2_3(arg0);
                    }
                  } else {
                    throw new TypeError("Trying to call a non-function");
                  }
                };
                setStep = function setStep(step, c1, arg2) {
                  let obj2;
                  obj = { kind: "running", title, subtitle: closure_3_11(str, c1, arg2), steps: obj2.buildConjureProgressSteps(closure_3_12(str), step) };
                  obj2 = _undefined(_undefined2[18]);
                  if (typeof isMounted === "function") {
                    if (ref.current) {
                      closure_2_3(obj);
                    }
                  } else {
                    throw new TypeError("Trying to call a non-function");
                  }
                };
                finishAndHandoff = function finishAndHandoff(projectId, arg1, arg2, arg3) {
                  return obj(...arguments);
                };
                obj = function _finishAndHandoff() {
                  let useReducedMotion;
                  obj = str((projectId, guildId, arg2, destination) => {
                    let closure_2 = arg2;
                    closure_4 = arg4;
                    c9 = 0;
                    let c10 = 0;
                    const iter = (function*(arg0, value, arg2, arg3) {
                      let emitDismissedNotice;
                      let name;
                      function waitMs(arg0) {
                        let resolved;
                        closure_0 = arg0;
                        if (arg0 <= 0) {
                          resolved = Promise.resolve();
                        } else {
                          const self = this;
                          const self2 = this;
                          resolved = new Promise((arg0) => {
                            const timerId = setTimeout(arg0, closure_0);
                          });
                        }
                        return resolved;
                      }
                      if (1 === tmp4) {
                        if (arg0 === 1) {
                          c10 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c10 = 3;
                          return { value, done: true };
                        } else {
                          num6.current = null;
                          closure_136_30(3, guildId, closure_2);
                          if (closure_136_7()) {
                            project = project.getProject(projectId);
                            closure_5 = project;
                            emitDismissedNotice = function emitDismissedNotice() {
                              if ("none" !== str) {
                                const obj2 = { project, name, guildId, kind: tmp };
                                obj = _undefined(_undefined2[19]);
                                const result = obj.notifyDismissedConjureCopy(obj2);
                              }
                            };
                            if (closure_136_6()) {
                              num6 = closure_2;
                              if (closure_2 == null) {
                                num6 = 260;
                                if (useReducedMotion.useReducedMotion) {
                                  num6 = 0;
                                }
                              }
                              ref = num6;
                              c9 = 2;
                              c10 = 1;
                              const obj5 = { value: waitMs(ref), done: false };
                              return obj5;
                            } else {
                              emitDismissedNotice();
                            }
                          }
                        }
                      } else if (arg0 === 1) {
                        c10 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c10 = 3;
                        return { value, done: true };
                      } else if (closure_136_7()) {
                        if (closure_136_6()) {
                          obj = { projectId, name: closure_136_9, guildId, destination };
                          ref.current(obj);
                        } else {
                          emitDismissedNotice();
                        }
                      }
                      yield "JSON";
                      ref = tmp;
                      str = closure_4;
                      if (closure_4 === undefined) {
                        str = "ready";
                      }
                      return "formatToPlainString";
                    })();
                    iter.next();
                    return iter;
                  });
                  return obj(...arguments);
                };
                name = _null.trim();
                const obj80 = closure_0(handoffDelayMs[17]);
                closure_10 = obj80.conjureCopyKeepsUpdates(c0, c1, c4, c3);
                const obj81 = closure_0(handoffDelayMs[17]);
                closure_11 = obj81.conjureCopyAutoPublishes(c0, c1, c4, c3);
                const obj82 = closure_0(handoffDelayMs[10]);
                closure_12 = obj82.conjureCopyChangesType(c0, c1);
                str = "copy";
                if (!closure_11) {
                  let str4 = "customize";
                  if (closure_12) {
                    str4 = "convert";
                  }
                  str = str4;
                }
                if ("copy" === str) {
                  str = closure_6;
                  closure_6.current = name;
                }
                let tmp403 = null;
                if (null != c1) {
                  str = closure_2_8.getGuild(c1);
                  name = undefined;
                  if (str != null) {
                    name = str.name;
                  }
                  c1 = name;
                  if (name == null) {
                    c1 = null;
                  }
                  tmp403 = c1;
                }
                closure_14 = tmp403;
                const intl2 = closure_0(handoffDelayMs[8]).intl;
                title = intl2.string(onComplete(handoffDelayMs[9]).lDV3VN);
                setStep(0, c1, closure_14);
                str = c1;
                const _confirm = closure_0.confirm;
                if (closure_10) {
                  const obj6 = { name, copy: true };
                  obj8 = obj6;
                } else {
                  obj8 = { name };
                }
                str = _confirm(str, obj8);
                c8 = 3;
                c9 = 1;
                return { value: str, done: false };
              }
            } else if (2 === tmp4) {
              ref2 = 0;
              str = projectId;
              const tmp361 = closure_6;
              if (null != projectId) {
                const obj11 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: false };
                const obj78 = onComplete(handoffDelayMs[21]);
                str = obj78.dispatch(obj11);
              }
              closure_6.current = null;
              str = ref;
              ref.current = false;
              throw tmp361;
            } else if (3 === tmp4) {
              if (arg0 === 1) {
                c9 = 3;
                throw value;
              } else if (arg0 === 2) {
                ref2 = 0;
                if (null != projectId) {
                  const obj12 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: false };
                  const obj75 = onComplete(handoffDelayMs[21]);
                  obj75.dispatch(obj12);
                }
                str = closure_6;
                closure_6.current = null;
                ref.current = false;
                c9 = 3;
                return { value, done: true };
              } else if (sameAccount()) {
                if (null == value) {
                  str = updatePhase;
                  updatePhase({ kind: "form" });
                  ref2 = 0;
                  if (null != projectId) {
                    const obj15 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: false };
                    const obj73 = onComplete(handoffDelayMs[21]);
                    obj73.dispatch(obj15);
                  }
                  str = closure_6;
                  closure_6.current = null;
                  ref.current = false;
                  c9 = 3;
                  return { value: null, done: true };
                } else {
                  str = value.ok;
                  if (str) {
                    projectId = value.projectId;
                    str = value.guildId;
                    let tmp278 = null;
                    if (null != str) {
                      str = closure_2_8.getGuild(str);
                      let name1;
                      if (str != null) {
                        name1 = str.name;
                      }
                      _null = name1;
                      if (name1 == null) {
                        _null = null;
                      }
                      tmp278 = _null;
                    }
                    closure_19 = tmp278;
                    const obj64 = closure_0(handoffDelayMs[17]);
                    str = obj64.sendConjureCopyFirstMessage(c0, projectId, c1, c3);
                    const tmp293 = closure_11 || null == str;
                    if (!tmp293) {
                      str = projectId;
                      const obj65 = closure_0(handoffDelayMs[20]);
                      let result = obj65.allowConjureRemixPermissions(projectId, c0.id);
                    }
                    if ("copy" !== str) {
                      str = closure_12;
                      if (str) {
                        str = ref;
                        watchConversionAfterSetup(projectId, str, ref);
                      }
                      let tmp318 = isMounted();
                      if (tmp318) {
                        str = sameAccount;
                        tmp318 = sameAccount();
                      }
                      if (tmp318) {
                        const obj17 = { projectId, name, guildId: str, destination: null };
                        ref2.current(obj17);
                      }
                      str = value;
                      ref2 = 0;
                      if (null != projectId) {
                        const obj19 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: false };
                        const obj70 = onComplete(handoffDelayMs[21]);
                        obj70.dispatch(obj19);
                      }
                      closure_6.current = null;
                      ref.current = false;
                      c9 = 3;
                      return { value: str, done: true };
                    } else {
                      const obj22 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: true };
                      const obj66 = onComplete(handoffDelayMs[21]);
                      obj66.dispatch(obj22);
                      setStep(1, str, closure_19);
                      str = projectId;
                      c8 = 4;
                      c9 = 1;
                      const obj23 = { value: closure_2_13(projectId), done: false };
                      return obj23;
                    }
                  } else {
                    updatePhase({ kind: "form" });
                    ref2 = 0;
                    str = projectId;
                    const tmp266 = value;
                    if (null != projectId) {
                      const obj25 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: false };
                      const obj61 = onComplete(handoffDelayMs[21]);
                      str = obj61.dispatch(obj25);
                    }
                    closure_6.current = null;
                    str = ref;
                    ref.current = false;
                    c9 = 3;
                    return { value: tmp266, done: true };
                  }
                }
              } else {
                ref2 = 0;
                str = projectId;
                if (null != projectId) {
                  const obj28 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: false };
                  const obj58 = onComplete(handoffDelayMs[21]);
                  str = obj58.dispatch(obj28);
                }
                closure_6.current = null;
                str = ref;
                ref.current = false;
                c9 = 3;
                return { value, done: true };
              }
            } else if (4 === tmp4) {
              if (arg0 === 1) {
                c9 = 3;
                throw value;
              } else if (arg0 === 2) {
                ref2 = 0;
                if (null != projectId) {
                  const obj31 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: false };
                  const obj55 = onComplete(handoffDelayMs[21]);
                  obj55.dispatch(obj31);
                }
                str = closure_6;
                closure_6.current = null;
                ref.current = false;
                c9 = 3;
                return { value, done: true };
              } else {
                closure_21 = value;
                str = sameAccount();
                if (str) {
                  str = closure_21.ok;
                  if (str) {
                    if (null != str) {
                      str = closure_2_10.getSourceLive;
                      if (false === str(projectId)) {
                        const obj53 = closure_0(handoffDelayMs[20]);
                        const result1 = obj53.allowConjureRemixPermissions(projectId, c0.id);
                        str = finishAndHandoff(projectId, str, closure_19, null);
                        c8 = 5;
                        c9 = 1;
                        return { value: str, done: false };
                      }
                    }
                    str = setStep(2, str, closure_19);
                    if (null != str) {
                      const obj36 = {
                        onPreviewWaiting(arg0) {
                                          let obj2;
                                          let num = 2;
                                          const tmp = arg0;
                                          if (tmp) {
                                            num = 1;
                                          }
                                          obj = { kind: "running", title, subtitle: closure_3_11(closure_1_13, closure_1_18, closure_1_19), steps: obj2.buildConjureProgressSteps(closure_3_12(closure_1_13), num) };
                                          obj2 = closure_0(handoffDelayMs[18]);
                                          if (typeof closure_1_6 === "function") {
                                            if (str.current) {
                                              closure_3(obj);
                                            }
                                          } else {
                                            throw new TypeError("Trying to call a non-function");
                                          }
                                        }
                      };
                      const obj50 = closure_0(handoffDelayMs[20]);
                      str = obj50.publishConjureCopy(projectId, str, c0.id, obj36);
                      c8 = 6;
                      c9 = 1;
                      return { value: str, done: false };
                    } else {
                      str = preparePersonalCopyLive(projectId, c0, ref);
                      c8 = 7;
                      c9 = 1;
                      return { value: str, done: false };
                    }
                  } else {
                    closure_6.current = null;
                    if (isMounted()) {
                      const obj41 = { kind: "failed", projectId, guildId: str, title, subtitle: closure_2_11(str, str, closure_19), steps: obj44.buildConjureProgressSteps(closure_2_12(str), 1, undefined, 1), error: intl.formatToPlainString(onComplete(handoffDelayMs[9]).Up6Ssw, obj42) };
                      obj44 = closure_0(handoffDelayMs[18]);
                      intl = closure_0(handoffDelayMs[8]).intl;
                      obj42 = { reason: closure_21.reason };
                      updatePhase(obj41);
                      ref2 = 0;
                      str = projectId;
                      const tmp203 = value;
                      if (null != projectId) {
                        const obj43 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: false };
                        const obj46 = onComplete(handoffDelayMs[21]);
                        str = obj46.dispatch(obj43);
                      }
                      closure_6.current = null;
                      str = ref;
                      ref.current = false;
                      c9 = 3;
                      return { value: tmp203, done: true };
                    } else {
                      project = closure_2_9.getProject(projectId);
                      closure_3 = project;
                      if (project == null) {
                        closure_3 = c0;
                      }
                      project = closure_3;
                      const obj47 = { project, name, guildId: str, kind: "failed" };
                      const obj38 = closure_0(handoffDelayMs[19]);
                      const result2 = obj38.notifyDismissedConjureCopy(obj47);
                      ref2 = 0;
                      const tmp172 = value;
                      if (null != projectId) {
                        const obj48 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: false };
                        const obj40 = onComplete(handoffDelayMs[21]);
                        obj40.dispatch(obj48);
                      }
                      closure_6.current = null;
                      ref.current = false;
                      c9 = 3;
                      return { value: tmp172, done: true };
                    }
                  }
                } else {
                  ref2 = 0;
                  str = projectId;
                  const tmp144 = value;
                  if (null != projectId) {
                    const obj51 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: false };
                    const obj35 = onComplete(handoffDelayMs[21]);
                    str = obj35.dispatch(obj51);
                  }
                  closure_6.current = null;
                  str = ref;
                  ref.current = false;
                  c9 = 3;
                  return { value: tmp144, done: true };
                }
              }
            } else if (5 === tmp4) {
              if (arg0 === 1) {
                c9 = 3;
                throw value;
              } else if (arg0 === 2) {
                ref2 = 0;
                if (null != projectId) {
                  const obj54 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: false };
                  const obj32 = onComplete(handoffDelayMs[21]);
                  obj32.dispatch(obj54);
                }
                str = closure_6;
                closure_6.current = null;
                ref.current = false;
                c9 = 3;
                return { value, done: true };
              } else {
                str = value;
                ref2 = 0;
                if (null != projectId) {
                  const obj57 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: false };
                  const obj29 = onComplete(handoffDelayMs[21]);
                  obj29.dispatch(obj57);
                }
                closure_6.current = null;
                ref.current = false;
                c9 = 3;
                return { value: str, done: true };
              }
            } else if (6 === tmp4) {
              if (arg0 === 1) {
                c9 = 3;
                throw value;
              } else if (arg0 === 2) {
                ref2 = 0;
                if (null != projectId) {
                  const obj60 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: false };
                  const obj26 = onComplete(handoffDelayMs[21]);
                  obj26.dispatch(obj60);
                }
                str = closure_6;
                closure_6.current = null;
                ref.current = false;
                c9 = 3;
                return { value, done: true };
              } else {
                appChannelId = value;
                str = sameAccount();
                if (str) {
                  str = null;
                  if (null != appChannelId) {
                    const obj24 = closure_0(handoffDelayMs[20]);
                    str = obj24.resolveConjureCopyDestination(projectId, str, appChannelId.appChannelId);
                  }
                  let str3 = "failed";
                  const tmp105 = finishAndHandoff;
                  if (null != appChannelId) {
                    str3 = "ready";
                  }
                  str = tmp105(tmp106, tmp107, tmp108, str, str3);
                  c8 = 8;
                  c9 = 1;
                  return { value: str, done: false };
                } else {
                  ref2 = 0;
                  str = projectId;
                  const tmp88 = value;
                  if (null != projectId) {
                    const obj67 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: false };
                    const obj21 = onComplete(handoffDelayMs[21]);
                    str = obj21.dispatch(obj67);
                  }
                  closure_6.current = null;
                  str = ref;
                  ref.current = false;
                  c9 = 3;
                  return { value: tmp88, done: true };
                }
              }
            } else if (7 === tmp4) {
              if (arg0 === 1) {
                c9 = 3;
                throw value;
              } else if (arg0 === 2) {
                ref2 = 0;
                if (null != projectId) {
                  const obj69 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: false };
                  const obj18 = onComplete(handoffDelayMs[21]);
                  obj18.dispatch(obj69);
                }
                str = closure_6;
                closure_6.current = null;
                ref.current = false;
                c9 = 3;
                return { value, done: true };
              } else {
                str = sameAccount();
                if (str) {
                  closure_25 = null != closure_2_10.getFailure(projectId);
                  str = !closure_25;
                  if (str) {
                    let isSetupCompletedResult = closure_2_10.isSetupCompleted(projectId);
                    if (!isSetupCompletedResult) {
                      const integrationStatus = closure_2_9.getIntegrationStatus(projectId);
                      let preview_ready;
                      if (integrationStatus != null) {
                        preview_ready = integrationStatus.preview_ready;
                      }
                      isSetupCompletedResult = true === preview_ready;
                    }
                    str = isSetupCompletedResult;
                  }
                  str = closure_25;
                  str2 = "failed";
                  if (!closure_25) {
                    str = "none" && "ready";
                    str2 = str;
                  }
                  const obj16 = closure_0(handoffDelayMs[20]);
                  closure_28 = obj16.resolveConjureCopyDestination(projectId, null);
                  str = finishAndHandoff(projectId, null, null, closure_28, str2);
                  c8 = 9;
                  c9 = 1;
                  return { value: str, done: false };
                } else {
                  ref2 = 0;
                  str = projectId;
                  const tmp43 = value;
                  if (null != projectId) {
                    const obj74 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: false };
                    const obj13 = onComplete(handoffDelayMs[21]);
                    str = obj13.dispatch(obj74);
                  }
                  closure_6.current = null;
                  str = ref;
                  ref.current = false;
                  c9 = 3;
                  return { value: tmp43, done: true };
                }
              }
            } else if (8 === tmp4) {
              if (arg0 === 1) {
                c9 = 3;
                throw value;
              } else if (arg0 === 2) {
                ref2 = 0;
                if (null != projectId) {
                  const obj77 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: false };
                  const obj10 = onComplete(handoffDelayMs[21]);
                  obj10.dispatch(obj77);
                }
                str = closure_6;
                closure_6.current = null;
                ref.current = false;
                let num6 = 3;
                c9 = 3;
                return { value, done: true };
              } else {
                str = value;
                ref2 = 0;
                if (null != projectId) {
                  const obj83 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: false };
                  const obj7 = onComplete(handoffDelayMs[21]);
                  obj7.dispatch(obj83);
                }
                closure_6.current = null;
                ref.current = false;
                c9 = 3;
                return { value: str, done: true };
              }
            } else if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              ref2 = 0;
              if (null != projectId) {
                const obj4 = onComplete(handoffDelayMs[21]);
                const obj85 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: false };
                obj4.dispatch(obj85);
              }
              str = closure_6;
              closure_6.current = null;
              ref.current = false;
              c9 = 3;
              return { value, done: true };
            } else {
              str = value;
              ref2 = 0;
              if (null != projectId) {
                obj = onComplete(handoffDelayMs[21]);
                const obj87 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: false };
                obj.dispatch(obj87);
              }
              closure_6.current = null;
              ref.current = false;
              c9 = 3;
              return { value: str, done: true };
            }
          }
        } catch (tmp424) {
          closure_6 = tmp424;
          if (0 === ref2) {
            c9 = 3;
            throw tmp424;
          } else {
            c8 = 2;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  const items1 = [remix, handoffDelayMs];
  obj = {
    phase: first,
    start: useCallback(function(arg0) {
      return closure_0(...arguments);
    }, items1)
  };
  return obj;
};
