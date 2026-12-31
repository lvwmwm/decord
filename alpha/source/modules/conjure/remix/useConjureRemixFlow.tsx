// Module ID: 11341
// Function ID: 11342
// Name: useConjureRemixFlow
// Dependencies: [32, 5, 19, 5399, 502, 5262, 5552, 8065, 1114, 4499, 11022, 7989, 11040, 5490, 8029, 11342, 11343, 11349, 11350, 2]
// Exports: default

// Module 11341 (useConjureRemixFlow)
import intl7 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7989 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import react_mod from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import GuildStore from "GuildStore" /* 5262 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjureRemixStore from "ConjureRemixStore" /* 8065 */;
import size from "module_2" /* 2 */;

let c5, closure_3, ref;

function progressSubtitle(arg0, arg1, server) {
  let stringResult1;
  if ("convert" === arg0) {
    let stringResult;
    if (null == arg1) {
      const intl6 = intl7.intl;
      stringResult = intl6.string(_modDef4499["2TH5KD"]);
    } else if (null != server) {
      const intl5 = intl7.intl;
      const obj2 = { server };
      stringResult = intl5.formatToPlainString(_modDef4499["ic4+9u"], obj2);
    } else {
      const intl4 = intl7.intl;
      stringResult = intl4.string(_modDef4499["5hZZcU"]);
    }
    stringResult1 = stringResult;
  } else if ("customize" === arg0) {
    const intl3 = intl7.intl;
    stringResult1 = intl3.string(_modDef4499.nPHAZU);
  } else if (null != server) {
    const intl2 = intl7.intl;
    obj = { server };
    stringResult1 = intl2.formatToPlainString(_modDef4499["4PdfX/"], obj);
  } else {
    const intl = intl7.intl;
    stringResult1 = intl.string(_modDef4499.JdEug0);
  }
  return stringResult1;
}
function stepLabels(arg0, server, arg2) {
  let stringResult;
  let tmp7;
  let tmp9;
  if ("convert" === arg0) {
    const intl4 = intl7.intl;
    stringResult = intl4.string(_modDef4499.OiqZcK);
    tmp7 = importDefault;
    tmp9 = require;
  } else if ("customize" === arg0) {
    const intl3 = intl7.intl;
    stringResult = intl3.string(_modDef4499.f18FQe);
    tmp7 = importDefault;
    tmp9 = require;
  } else if (null != server) {
    const intl2 = intl7.intl;
    obj = { server };
    stringResult = intl2.formatToPlainString(_modDef4499.kixDyu, obj);
    tmp7 = importDefault;
    tmp9 = require;
  } else {
    let FUZyEf;
    const intl = intl7.intl;
    const string = intl.string;
    const tmp5 = _modDef4499;
    const tmp2 = require;
    if (arg2) {
      FUZyEf = tmp5.FUZyEf;
      tmp7 = tmp4;
    } else {
      FUZyEf = tmp5["9oa9Om"];
      tmp7 = tmp4;
    }
    stringResult = string(FUZyEf);
    tmp9 = tmp2;
  }
  const intl5 = tmp9(1114).intl;
  const items = [intl5.string(tmp7(4499).hnnqud), , ];
  const intl6 = tmp9(1114).intl;
  items[1] = intl6.string(tmp7(4499).b4zSWD);
  items[2] = stringResult;
  return items;
}
function waitForRemixSetup(arg0, fn) {
  let obj3;
  let closure_0 = arg0;
  let closure_1 = fn;
  obj = ConjureRemixStore;
  let failure = ConjureRemixStore.getFailure(arg0);
  if (null != failure) {
    let obj2 = { ok: false, reason: failure };
    obj3 = obj2;
  } else if (obj.isSetupCompleted(arg0)) {
    obj3 = { ok: true };
  } else {
    obj3 = null;
    if (!obj.isStarting(arg0)) {
      obj3 = null;
      if (null == obj.getSetupStartedAt(arg0)) {
        let tmp2 = ConjureProjectStore;
        let integrationStatus = ConjureProjectStore.getIntegrationStatus(arg0);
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
    const tmp10 = globalThis;
    return Promise.resolve(obj3);
  } else {
    let setupStage = obj.getSetupStage(arg0);
    if (null != setupStage) {
      fn(setupStage);
    }
    const self = this;
    const self2 = this;
    const promise = new Promise((arg0) => {
      closure_0 = arg0;
      setupStage = c2;
      obj = ConjureRemixStore;
      c2 = null != ConjureRemixStore.getSetupStartedAt(closure_0);
      function done(arg0) {

      }
      let num = 45000;
      let _setTimeout = setTimeout;
      if (!c2) {
        let tmp = closure_0;
        num = closure_0(setupStage[10]).CONJURE_REMIX_STARTING_MAX_MS;
      }
      let closure_4 = _setTimeout(() => {
        if (typeof done === "function") {
          const _clearTimeout = clearTimeout;
          obj = { ok: true };
          clearTimeout(closure_4);
          ConjureRemixStore.removeChangeListener(check);
          ConjureProjectStore.removeChangeListener(check);
          closure_0(obj);
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      }, num);
      function check() {
        let timeout;
        let tmp = c2;
        if (!tmp) {
          tmp = null == ConjureRemixStore.getSetupStartedAt(closure_0);
        }
        if (!tmp) {
          c2 = true;
          let _clearTimeout = clearTimeout;
          clearTimeout(timeout);
          const _setTimeout = setTimeout;
          timeout = setTimeout(() => {
            if (typeof done === "function") {
              const _clearTimeout = clearTimeout;
              obj = { ok: true };
              clearTimeout(closure_1_4);
              ConjureRemixStore.removeChangeListener(check);
              ConjureProjectStore.removeChangeListener(check);
              closure_1_0(obj);
            } else {
              throw new TypeError("Trying to call a non-function");
            }
          }, 45000);
        }
        setupStage = ConjureRemixStore.getSetupStage(closure_0);
        let tmp9 = null != setupStage;
        if (tmp9) {
          tmp9 = setupStage !== setupStage;
        }
        if (tmp9) {
          setupStage(setupStage);
        }
        const failure = closure_1_10.getFailure(closure_0);
        if (null != failure) {
          obj = { ok: false, reason: failure };
          const obj2 = { ok: false, reason: failure };
        } else if (closure_1_10.isSetupCompleted(closure_0)) {
          obj = { ok: true };
        } else {
          obj = null;
          if (!closure_1_10.isStarting(closure_0)) {
            obj = null;
            if (null == closure_1_10.getSetupStartedAt(closure_0)) {
              integrationStatus = integrationStatus.getIntegrationStatus(tmp13);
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
            closure_0(obj);
          } else {
            throw new TypeError("Trying to call a non-function");
          }
        }
      }
      obj.addChangeListener(check);
      ConjureProjectStore.addChangeListener(check);
    });
    let tmp9 = promise;
    return promise;
  }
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
            const obj4 = {
              value: waitForRemixSetup(closure_0, () => {

                      }),
              done: false
            };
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
  let closure_6 = react.useRef(onComplete);
  const items = [onComplete];
  const effect = react.useEffect(() => {
    closure_6.current = onComplete;
  }, items);
  const effect1 = react.useEffect(() => {
    closure_4.current = true;
    return () => {
      closure_1_4.current = false;
    };
  }, []);
  const useCallback = react.useCallback;
  let closure_0 = _asyncToGenerator(async (arg0, value) => {
    let c0;
    let c1;
    let c2;
    let c3;
    let c4;
    let intl;
    let obj17;
    let obj26;
    let ref2;
    let tmp;
    function watchConversionAfterSetup(projectId, c20, arg2) {
      return closure_1_16(...arguments);
    }
    function preparePersonalCopyLive(projectId, c0, arg2) {
      return title(...arguments);
    }
    closure_0 = arg0;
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
        return { value: "JSON", done: null };
      }
    } else {
      try {
        let _null;
        let isMounted;
        let name;
        let closure_9;
        let closure_10;
        let closure_11;
        let c12;
        let c13;
        let closure_14;
        let title;
        let projectId;
        let guildId;
        let closure_19;
        let c20;
        let closure_21;
        let appChannelId;
        let c23;
        let closure_24;
        let sameAccount;
        let num = 2;
        c8 = 2;
        const tmp4 = c7;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_4 = tmp;
            c0 = undefined;
            c1 = undefined;
            _null = undefined;
            c3 = undefined;
            c4 = undefined;
            ({ source: c0, serverId: c1, name: c2, changes: c3, autoUpdates: c4 } = closure_0);
            ref = undefined;
            isMounted = undefined;
            name = undefined;
            closure_9 = undefined;
            closure_10 = undefined;
            closure_11 = undefined;
            c12 = undefined;
            c13 = undefined;
            closure_14 = undefined;
            title = undefined;
            value = undefined;
            projectId = undefined;
            guildId = undefined;
            closure_19 = undefined;
            c20 = undefined;
            closure_21 = undefined;
            appChannelId = undefined;
            c23 = undefined;
            closure_24 = undefined;
            sameAccount = function sameAccount() {
              return sameAccount.getId() === closure_5;
            };
            c7 = 1;
            c8 = 1;
            return { value: "formatToPlainString", done: true };
          }
        } else {
          let updatePhase;
          let setStep;
          let finishAndHandoff;
          let hasProfileWidgetResult;
          if (1 === tmp4) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              let obj4 = { value, done: true };
              return obj4;
            } else if (ref.current) {
              c8 = 3;
              return { value: null, done: true };
            } else {
              let obj8;
              ref.current = true;
              id.getId();
              isMounted = function isMounted() {
                return _undefined3.current;
              };
              ref = 1;
              updatePhase = function updatePhase(arg0) {
                if (typeof isMounted === "function") {
                  if (closure_2_4.current) {
                    closure_2_3(arg0);
                  }
                } else {
                  throw new TypeError("Trying to call a non-function");
                }
              };
              setStep = function setStep(step, c18, arg2, arg3) {
                let obj2;
                obj = { kind: "running", title, subtitle: closure_3_11(c12, c18, arg2), steps: obj2.buildConjureProgressSteps(closure_3_12(c12, arg2, c13), step, undefined) };
                obj2 = _undefined(_undefined2[17]);
                if (typeof isMounted === "function") {
                  if (closure_2_4.current) {
                    closure_2_3(obj);
                  }
                } else {
                  throw new TypeError("Trying to call a non-function");
                }
              };
              finishAndHandoff = function finishAndHandoff(projectId, c18, arg2, c23) {
                return obj(...arguments);
              };
              obj = function _finishAndHandoff() {
                obj = _undefined3((projectId, guildId, destination, arg3) => {
                  closure_3 = arg3;
                  c7 = 0;
                  c8 = 0;
                  return (function*(arg0, value, arg2, arg3) {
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
                    if (c8 === 2) {
                      c8 = 3;
                      throw new TypeError("Generator functions may not be called on executing generators");
                    } else if (tmp4 === 3) {
                      if (arg0 === 1) {
                        throw value;
                      } else if (arg0 === 2) {
                        return { value, done: true };
                      } else {
                        return { value: "JSON", done: null };
                      }
                    } else {
                      try {
                        c8 = 2;
                        if (0 === c7) {
                          if (arg0 === 1) {
                            c8 = 3;
                            throw value;
                          } else if (arg0 === 2) {
                            c8 = 3;
                            return { value, done: true };
                          } else {
                            closure_5 = tmp2;
                            destination = closure_3;
                            setStep(3, guildId, destination);
                            if (isMounted()) {
                              if (sameAccount()) {
                                num7 = destination;
                                if (destination == null) {
                                  num7 = 260;
                                  if (isMounted.useReducedMotion) {
                                    num7 = 0;
                                  }
                                }
                                c7 = 1;
                                c8 = 1;
                                const obj4 = { value: waitMs(num7), done: false };
                                return obj4;
                              }
                            }
                          }
                        } else if (arg0 === 1) {
                          c8 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c8 = 3;
                          return { value, done: true };
                        } else {
                          const tmp8 = closure_134_6() && closure_134_7();
                          if (tmp8) {
                            obj = { projectId, name: closure_134_8, guildId, destination };
                            ref.current(obj);
                          }
                        }
                        c8 = 3;
                        return { value: "JSON", done: null };
                      } catch (tmp24) {
                        c8 = 3;
                        throw tmp24;
                      }
                    }
                  })();
                });
                return obj(...arguments);
              };
              name = _null.trim();
              const obj35 = closure_0(handoffDelayMs[16]);
              closure_9 = obj35.conjureCopyKeepsUpdates(c0, c1, c4, c3);
              const obj36 = closure_0(handoffDelayMs[16]);
              closure_10 = obj36.conjureCopyAutoPublishes(c0, c1, c4, c3);
              const obj37 = closure_0(handoffDelayMs[10]);
              closure_11 = obj37.conjureCopyChangesType(c0, c1);
              hasProfileWidgetResult = "copy";
              if (!closure_10) {
                let str = "customize";
                if (closure_11) {
                  str = "convert";
                }
                hasProfileWidgetResult = str;
              }
              c12 = hasProfileWidgetResult;
              hasProfileWidgetResult = "copy" === c12 && null == c1;
              if (hasProfileWidgetResult) {
                const obj38 = closure_0(handoffDelayMs[12]);
                hasProfileWidgetResult = obj38.hasProfileWidget(c0);
              }
              c13 = hasProfileWidgetResult;
              let tmp215 = null;
              if (null != c1) {
                hasProfileWidgetResult = GuildStore.getGuild(c1);
                name = undefined;
                if (hasProfileWidgetResult != null) {
                  name = hasProfileWidgetResult.name;
                }
                c1 = name;
                if (name == null) {
                  c1 = null;
                }
                tmp215 = c1;
              }
              closure_14 = tmp215;
              const intl2 = closure_0(handoffDelayMs[8]).intl;
              const obj5 = { projectName: name };
              title = intl2.formatToPlainString(onComplete(handoffDelayMs[9]).lDV3VN, obj5);
              setStep(0, c1, closure_14);
              hasProfileWidgetResult = c1;
              const _confirm = closure_0.confirm;
              if (closure_9) {
                const obj7 = { name, copy: true };
                obj8 = obj7;
              } else {
                obj8 = { name };
              }
              hasProfileWidgetResult = _confirm(hasProfileWidgetResult, obj8);
              c7 = 3;
              c8 = 1;
              const obj9 = { value: hasProfileWidgetResult, done: false };
              return obj9;
            }
          } else if (2 === tmp4) {
            ref = 0;
            hasProfileWidgetResult = ref;
            ref.current = false;
            throw ref;
          } else if (3 === tmp4) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              ref = 0;
              ref.current = false;
              c8 = 3;
              const obj11 = { value, done: true };
              return obj11;
            } else {
              hasProfileWidgetResult = sameAccount();
              if (hasProfileWidgetResult) {
                if (null == value) {
                  hasProfileWidgetResult = updatePhase;
                  updatePhase({ kind: "form" });
                  ref = 0;
                  ref.current = false;
                  c8 = 3;
                  return { value: null, done: true };
                } else {
                  hasProfileWidgetResult = value.ok;
                  if (hasProfileWidgetResult) {
                    projectId = value.projectId;
                    hasProfileWidgetResult = value.guildId;
                    guildId = hasProfileWidgetResult;
                    let tmp120 = null;
                    if (null != guildId) {
                      hasProfileWidgetResult = GuildStore.getGuild(guildId);
                      let name1;
                      if (hasProfileWidgetResult != null) {
                        name1 = hasProfileWidgetResult.name;
                      }
                      _null = name1;
                      if (name1 == null) {
                        _null = null;
                      }
                      tmp120 = _null;
                    }
                    closure_19 = tmp120;
                    const obj29 = closure_0(handoffDelayMs[16]);
                    hasProfileWidgetResult = obj29.sendConjureCopyFirstMessage(c0, projectId, c1, c3);
                    c20 = hasProfileWidgetResult;
                    let tmp135 = closure_10;
                    if (!tmp135) {
                      hasProfileWidgetResult = guildId;
                      tmp135 = null == guildId;
                    }
                    if (!tmp135) {
                      hasProfileWidgetResult = projectId;
                      const obj30 = closure_0(handoffDelayMs[18]);
                      const result = obj30.allowConjureRemixPermissions(projectId, c0.id);
                    }
                    hasProfileWidgetResult = c12;
                    if ("copy" !== c12) {
                      hasProfileWidgetResult = closure_11;
                      if (hasProfileWidgetResult) {
                        hasProfileWidgetResult = ref;
                        watchConversionAfterSetup(projectId, c20, ref);
                      }
                      let tmp156 = isMounted();
                      if (tmp156) {
                        hasProfileWidgetResult = sameAccount;
                        tmp156 = sameAccount();
                      }
                      if (tmp156) {
                        const obj12 = { projectId, name, guildId, destination: null };
                        const currentResult = ref.current(obj12);
                      }
                      hasProfileWidgetResult = value;
                      ref = 0;
                      ref.current = false;
                      c8 = 3;
                      const obj13 = { value: hasProfileWidgetResult, done: true };
                      return obj13;
                    } else {
                      setStep(1, guildId, closure_19);
                      hasProfileWidgetResult = (arg0) => {
                        let obj2;
                        let stringResult;
                        if ("preparing" === arg0) {
                          const intl = closure_0(handoffDelayMs[8]).intl;
                          obj = { kind: "running", title, subtitle: closure_3_11(closure_1_12, guildId, closure_1_19), steps: obj2.buildConjureProgressSteps(closure_3_12(closure_1_12, closure_1_19, closure_1_13), 1, stringResult) };
                          stringResult = intl.string(onComplete(handoffDelayMs[9]).rwUuys);
                          obj2 = closure_0(handoffDelayMs[17]);
                          if (typeof ref2 === "function") {
                            if (closure_4.current) {
                              hasProfileWidgetResult(obj);
                            }
                          } else {
                            throw new TypeError("Trying to call a non-function");
                          }
                        }
                      };
                      c7 = 4;
                      c8 = 1;
                      const obj14 = { value: waitForRemixSetup(projectId, hasProfileWidgetResult), done: false };
                      return obj14;
                    }
                  } else {
                    updatePhase({ kind: "form" });
                    ref = 0;
                    hasProfileWidgetResult = ref;
                    ref.current = false;
                    c8 = 3;
                    const obj15 = { value, done: true };
                    return obj15;
                  }
                }
              } else {
                ref = 0;
                hasProfileWidgetResult = ref;
                ref.current = false;
                c8 = 3;
                const obj16 = { value, done: true };
                return obj16;
              }
            }
          } else if (4 === tmp4) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              ref = 0;
              ref.current = false;
              c8 = 3;
              const obj18 = { value, done: true };
              return obj18;
            } else {
              closure_21 = value;
              hasProfileWidgetResult = sameAccount();
              if (hasProfileWidgetResult) {
                hasProfileWidgetResult = closure_21.ok;
                if (hasProfileWidgetResult) {
                  if (null != guildId) {
                    hasProfileWidgetResult = getSourceLive.getSourceLive;
                    if (false === hasProfileWidgetResult(projectId)) {
                      const obj24 = closure_0(handoffDelayMs[18]);
                      const result1 = obj24.allowConjureRemixPermissions(projectId, c0.id);
                      hasProfileWidgetResult = finishAndHandoff(projectId, guildId, closure_19, null);
                      c7 = 5;
                      c8 = 1;
                      const obj19 = { value: hasProfileWidgetResult, done: false };
                      return obj19;
                    }
                  }
                  hasProfileWidgetResult = setStep(2, guildId, closure_19);
                  if (null != guildId) {
                    const obj21 = closure_0(handoffDelayMs[18]);
                    const obj20 = {
                      onPreviewWaiting(arg0) {
                                        let obj2;
                                        let num = 2;
                                        if (arg0) {
                                          num = 1;
                                        }
                                        let stringResult;
                                        const tmp = guildId;
                                        if (arg0) {
                                          const intl = closure_0(handoffDelayMs[8]).intl;
                                          stringResult = intl.string(onComplete(handoffDelayMs[9]).rwUuys);
                                        }
                                        obj = { kind: "running", title, subtitle: closure_3_11(closure_1_12, tmp, closure_1_19), steps: obj2.buildConjureProgressSteps(closure_3_12(closure_1_12, closure_1_19, closure_1_13), num, stringResult) };
                                        obj2 = closure_0(handoffDelayMs[17]);
                                        if (typeof ref2 === "function") {
                                          if (closure_4.current) {
                                            hasProfileWidgetResult(obj);
                                          }
                                        } else {
                                          throw new TypeError("Trying to call a non-function");
                                        }
                                      },
                      onConsentWaiting(arg0) {
                                        let obj2;
                                        let stringResult;
                                        const tmp = guildId;
                                        if (arg0) {
                                          const intl = closure_0(handoffDelayMs[8]).intl;
                                          stringResult = intl.string(onComplete(handoffDelayMs[9]).JZWWkt);
                                        }
                                        obj = { kind: "running", title, subtitle: closure_3_11(closure_1_12, tmp, closure_1_19), steps: obj2.buildConjureProgressSteps(closure_3_12(closure_1_12, closure_1_19, closure_1_13), 2, stringResult) };
                                        obj2 = closure_0(handoffDelayMs[17]);
                                        if (typeof ref2 === "function") {
                                          if (closure_4.current) {
                                            hasProfileWidgetResult(obj);
                                          }
                                        } else {
                                          throw new TypeError("Trying to call a non-function");
                                        }
                                      }
                    };
                    hasProfileWidgetResult = obj21.publishConjureCopy(projectId, guildId, c0.id, obj20);
                    c7 = 6;
                    c8 = 1;
                    const obj22 = { value: hasProfileWidgetResult, done: false };
                    return obj22;
                  } else {
                    hasProfileWidgetResult = preparePersonalCopyLive(projectId, c0, ref);
                    c7 = 7;
                    c8 = 1;
                    const obj23 = { value: hasProfileWidgetResult, done: false };
                    return obj23;
                  }
                } else {
                  const obj25 = { kind: "failed", projectId, guildId, title, subtitle: progressSubtitle(c12, guildId, closure_19), steps: obj17.buildConjureProgressSteps(stepLabels(c12, closure_19, c13), 1, undefined, 1), error: intl.formatToPlainString(onComplete(handoffDelayMs[9]).Up6Ssw, obj26) };
                  obj17 = closure_0(handoffDelayMs[17]);
                  intl = closure_0(handoffDelayMs[8]).intl;
                  obj26 = { reason: closure_21.reason };
                  updatePhase(obj25);
                  ref = 0;
                  hasProfileWidgetResult = ref;
                  ref.current = false;
                  c8 = 3;
                  const obj27 = { value, done: true };
                  return obj27;
                }
              } else {
                ref = 0;
                hasProfileWidgetResult = ref;
                ref.current = false;
                c8 = 3;
                const obj28 = { value, done: true };
                return obj28;
              }
            }
          } else if (5 === tmp4) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              ref = 0;
              ref.current = false;
              c8 = 3;
              const obj31 = { value, done: true };
              return obj31;
            } else {
              hasProfileWidgetResult = value;
              ref = 0;
              ref.current = false;
              c8 = 3;
              const obj32 = { value: hasProfileWidgetResult, done: true };
              return obj32;
            }
          } else if (6 === tmp4) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              ref = 0;
              ref.current = false;
              c8 = 3;
              const obj33 = { value, done: true };
              return obj33;
            } else {
              appChannelId = value;
              hasProfileWidgetResult = sameAccount();
              if (hasProfileWidgetResult) {
                hasProfileWidgetResult = null;
                if (null != appChannelId) {
                  const obj10 = closure_0(handoffDelayMs[18]);
                  hasProfileWidgetResult = obj10.resolveConjureCopyDestination(projectId, guildId, appChannelId.appChannelId);
                }
                c23 = hasProfileWidgetResult;
                hasProfileWidgetResult = finishAndHandoff(projectId, guildId, closure_19, c23);
                c7 = 8;
                c8 = 1;
                const obj34 = { value: hasProfileWidgetResult, done: false };
                return obj34;
              } else {
                ref = 0;
                hasProfileWidgetResult = ref;
                ref.current = false;
                c8 = 3;
                const obj39 = { value, done: true };
                return obj39;
              }
            }
          } else if (7 === tmp4) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              ref = 0;
              ref.current = false;
              c8 = 3;
              const obj40 = { value, done: true };
              return obj40;
            } else {
              hasProfileWidgetResult = sameAccount();
              if (hasProfileWidgetResult) {
                const obj6 = closure_0(handoffDelayMs[18]);
                closure_24 = obj6.resolveConjureCopyDestination(projectId, null);
                const tmp24 = null;
                hasProfileWidgetResult = finishAndHandoff(projectId, null, null, closure_24);
                c7 = 9;
                c8 = 1;
                const obj41 = { value: hasProfileWidgetResult, done: false };
                return obj41;
              } else {
                ref = 0;
                hasProfileWidgetResult = ref;
                ref.current = false;
                c8 = 3;
                const obj42 = { value, done: true };
                return obj42;
              }
            }
          } else if (8 === tmp4) {
            if (arg0 === 1) {
              let num7 = 3;
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              ref = 0;
              ref.current = false;
              c8 = 3;
              const obj43 = { value, done: true };
              return obj43;
            } else {
              hasProfileWidgetResult = value;
              ref = 0;
              ref.current = false;
              c8 = 3;
              const obj44 = { value: hasProfileWidgetResult, done: true };
              return obj44;
            }
          } else if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            ref = 0;
            ref.current = false;
            c8 = 3;
            const obj45 = { value, done: true };
            return obj45;
          } else {
            hasProfileWidgetResult = value;
            ref = 0;
            let tmp8 = ref;
            ref.current = false;
            c8 = 3;
            obj = { value: hasProfileWidgetResult, done: true };
            return obj;
          }
        }
      } catch (tmp237) {
        ref = tmp237;
        if (0 === ref) {
          c8 = 3;
          throw tmp237;
        } else {
          c7 = 2;
        }
      }
    }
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
