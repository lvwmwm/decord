// Module ID: 10932
// Function ID: 10933
// Name: useConjureRemixFlow
// Dependencies: [32, 5, 19, 5311, 502, 5174, 5489, 7947, 1114, 4451, 10902, 7884, 10933, 5429, 7916, 10934, 10942, 10943, 2]
// Exports: default

// Module 10932 (useConjureRemixFlow)
import intl6 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7884 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import react_mod from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5311 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import GuildStore from "GuildStore" /* 5174 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5489 */;
import ConjureRemixStore from "ConjureRemixStore" /* 7947 */;
import size from "module_2" /* 2 */;

let closure_3;

function progressSubtitle(arg0, server) {
  let stringResult;
  if ("customize" === arg0) {
    const intl3 = intl6.intl;
    stringResult = intl3.string(_modDef4451.nPHAZU);
  } else if (null != server) {
    const intl2 = intl6.intl;
    obj = { server };
    stringResult = intl2.formatToPlainString(_modDef4451["4PdfX/"], obj);
  } else {
    const intl = intl6.intl;
    stringResult = intl.string(_modDef4451.JdEug0);
  }
  return stringResult;
}
function stepLabels(arg0, server, arg2) {
  let stringResult;
  let tmp7;
  let tmp9;
  if ("customize" === arg0) {
    const intl3 = intl6.intl;
    stringResult = intl3.string(_modDef4451.f18FQe);
    tmp7 = importDefault;
    tmp9 = require;
  } else if (null != server) {
    const intl2 = intl6.intl;
    obj = { server };
    stringResult = intl2.formatToPlainString(_modDef4451.kixDyu, obj);
    tmp7 = importDefault;
    tmp9 = require;
  } else {
    let FUZyEf;
    const intl = intl6.intl;
    const string = intl.string;
    const tmp5 = _modDef4451;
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
  const intl4 = tmp9(1114).intl;
  const items = [intl4.string(tmp7(4451).hnnqud), , ];
  const intl5 = tmp9(1114).intl;
  items[1] = intl5.string(tmp7(4451).b4zSWD);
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
          return { value: "IconComponent", done: "IconComponent" };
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
              return { value: "IconComponent", done: "IconComponent" };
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
let _slicedToArray = _slicedToArray_mod;
let _asyncToGenerator = _asyncToGenerator_mod;
let react = react_mod;
let result = size.fileFinishedImporting("modules/conjure/remix/useConjureRemixFlow.tsx");

export default function useConjureRemixFlow(remix) {
  let closure_4;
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
    let obj22;
    closure_0 = arg0;
    if (c8 === 2) {
      c8 = 3;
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
      let c6;
      let ref;
      try {
        let _null;
        let name;
        let closure_9;
        let c10;
        let c11;
        let closure_12;
        let title;
        let projectId;
        let guildId;
        let closure_17;
        let closure_18;
        let appChannelId;
        let c20;
        let closure_21;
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
            c0 = undefined;
            c1 = undefined;
            _null = undefined;
            c3 = undefined;
            c4 = undefined;
            ({ source: c0, serverId: c1, name: c2, changes: c3, autoUpdates: c4 } = closure_0);
            ref = undefined;
            let isMounted;
            name = undefined;
            closure_9 = undefined;
            c10 = undefined;
            c11 = undefined;
            closure_12 = undefined;
            title = undefined;
            value = undefined;
            projectId = undefined;
            guildId = undefined;
            closure_17 = undefined;
            closure_18 = undefined;
            appChannelId = undefined;
            c20 = undefined;
            closure_21 = undefined;
            sameAccount = function sameAccount() {
              return sameAccount.getId() === closure_5;
            };
            c7 = 1;
            c8 = 1;
            return { value: "format", done: true };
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
              ref = id.getId();
              isMounted = function isMounted() {
                return _undefined4.current;
              };
              c6 = 1;
              updatePhase = function updatePhase(arg0) {
                if (typeof isMounted === "function") {
                  if (ref.current) {
                    closure_2_3(arg0);
                  }
                } else {
                  throw new TypeError("Trying to call a non-function");
                }
              };
              setStep = function setStep(step, server, arg2) {
                let stringResult;
                let tmp;
                let tmp2;
                let tmpResult;
                obj = { kind: "running", title, subtitle: stringResult, steps: tmpResult.buildConjureProgressSteps(closure_3_12(c10, server, c11), step, arg2) };
                if ("customize" === c10) {
                  const intl3 = _undefined(_undefined3[8]).intl;
                  stringResult = intl3.string(_undefined2(_undefined3[9]).nPHAZU);
                  tmp2 = _undefined3;
                  tmp = _undefined;
                } else if (null != server) {
                  const intl2 = _undefined(_undefined3[8]).intl;
                  const obj2 = { server };
                  stringResult = intl2.formatToPlainString(_undefined2(_undefined3[9])["4PdfX/"], obj2);
                  tmp2 = _undefined3;
                  tmp = _undefined;
                } else {
                  tmp = _undefined;
                  tmp2 = _undefined3;
                  const intl = _undefined(_undefined3[8]).intl;
                  stringResult = intl.string(_undefined2(_undefined3[9]).JdEug0);
                }
                tmpResult = tmp(tmp2[16]);
                if (typeof isMounted === "function") {
                  if (ref.current) {
                    closure_2_3(obj);
                  }
                } else {
                  throw new TypeError("Trying to call a non-function");
                }
              };
              finishAndHandoff = function finishAndHandoff(projectId, c16, arg2, c20) {
                return obj(...arguments);
              };
              obj = function _finishAndHandoff() {
                obj = _undefined4((projectId, guildId, destination, arg3) => {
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
                        return { value: "IconComponent", done: "IconComponent" };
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
                            setStep(3, destination);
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
                        return { value: "IconComponent", done: "IconComponent" };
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
              const obj31 = closure_0(handoffDelayMs[15]);
              closure_9 = obj31.conjureCopyKeepsUpdates(c0, c1, c4, c3);
              hasProfileWidgetResult = "customize";
              if (closure_9) {
                hasProfileWidgetResult = "copy";
              }
              c10 = hasProfileWidgetResult;
              hasProfileWidgetResult = "copy" === c10 && null == c1;
              if (hasProfileWidgetResult) {
                const obj32 = closure_0(handoffDelayMs[12]);
                hasProfileWidgetResult = obj32.hasProfileWidget(c0);
              }
              c11 = hasProfileWidgetResult;
              let tmp166 = null;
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
                tmp166 = c1;
              }
              closure_12 = tmp166;
              let intl2 = closure_0(handoffDelayMs[8]).intl;
              const obj5 = { projectName: name };
              title = intl2.formatToPlainString(onComplete(handoffDelayMs[9]).lDV3VN, obj5);
              setStep(0, closure_12);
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
            c6 = 0;
            hasProfileWidgetResult = ref;
            ref.current = false;
            throw ref;
          } else if (3 === tmp4) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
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
                  c6 = 0;
                  ref.current = false;
                  c8 = 3;
                  return { value: null, done: true };
                } else {
                  hasProfileWidgetResult = value.ok;
                  if (hasProfileWidgetResult) {
                    projectId = value.projectId;
                    hasProfileWidgetResult = value.guildId;
                    guildId = hasProfileWidgetResult;
                    let tmp102 = null;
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
                      tmp102 = _null;
                    }
                    closure_17 = tmp102;
                    const obj27 = closure_0(handoffDelayMs[15]);
                    hasProfileWidgetResult = obj27.sendConjureCopyFirstMessage(c0, projectId, c1, c3);
                    let tmp117 = closure_9;
                    if (!tmp117) {
                      hasProfileWidgetResult = guildId;
                      tmp117 = null == guildId;
                    }
                    if (!tmp117) {
                      hasProfileWidgetResult = projectId;
                      const obj28 = closure_0(handoffDelayMs[17]);
                      const result = obj28.allowConjureRemixPermissions(projectId, c0.id);
                    }
                    setStep(1, closure_17);
                    hasProfileWidgetResult = waitForRemixSetup(projectId, (arg0) => {
                      if ("preparing" === arg0) {
                        const intl = closure_0(handoffDelayMs[8]).intl;
                        closure_1_23(1, closure_1_17, intl.string(onComplete(handoffDelayMs[9]).rwUuys));
                      }
                    });
                    c7 = 4;
                    c8 = 1;
                    const obj12 = { value: hasProfileWidgetResult, done: false };
                    return obj12;
                  } else {
                    updatePhase({ kind: "form" });
                    c6 = 0;
                    hasProfileWidgetResult = ref;
                    ref.current = false;
                    c8 = 3;
                    const obj13 = { value, done: true };
                    return obj13;
                  }
                }
              } else {
                c6 = 0;
                hasProfileWidgetResult = ref;
                ref.current = false;
                c8 = 3;
                const obj14 = { value, done: true };
                return obj14;
              }
            }
          } else if (4 === tmp4) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              ref.current = false;
              c8 = 3;
              const obj15 = { value, done: true };
              return obj15;
            } else {
              closure_18 = value;
              hasProfileWidgetResult = sameAccount();
              if (hasProfileWidgetResult) {
                hasProfileWidgetResult = closure_18.ok;
                if (hasProfileWidgetResult) {
                  hasProfileWidgetResult = c10;
                  if ("customize" === c10) {
                    hasProfileWidgetResult = finishAndHandoff(projectId, guildId, closure_17, null);
                    c7 = 5;
                    c8 = 1;
                    const obj16 = { value: hasProfileWidgetResult, done: false };
                    return obj16;
                  } else {
                    setStep(2, closure_17);
                    hasProfileWidgetResult = guildId;
                    if (null != guildId) {
                      const obj21 = closure_0(handoffDelayMs[17]);
                      hasProfileWidgetResult = {
                        onPreviewWaiting(arg0) {
                                            let num = 2;
                                            const tmp = closure_1_23;
                                            if (arg0) {
                                              num = 1;
                                            }
                                            let stringResult;
                                            const tmp2 = closure_1_17;
                                            if (arg0) {
                                              const intl = closure_0(handoffDelayMs[8]).intl;
                                              stringResult = intl.string(onComplete(handoffDelayMs[9]).rwUuys);
                                            }
                                            tmp(num, tmp2, stringResult);
                                          },
                        onConsentWaiting(arg0) {
                                            let stringResult;
                                            const tmp = closure_1_23;
                                            const tmp2 = closure_1_17;
                                            if (arg0) {
                                              const intl = closure_0(handoffDelayMs[8]).intl;
                                              stringResult = intl.string(onComplete(handoffDelayMs[9]).JZWWkt);
                                            }
                                            tmp(2, tmp2, stringResult);
                                          }
                      };
                      c7 = 6;
                      c8 = 1;
                      const obj18 = { value: obj21.publishConjureCopy(projectId, guildId, c0.id, hasProfileWidgetResult), done: false };
                      return obj18;
                    } else {
                      hasProfileWidgetResult = function preparePersonalCopyLive(projectId, c0, arg2) {
                        return closure_1_15(...arguments);
                      };
                      c7 = 7;
                      c8 = 1;
                      const obj19 = { value: hasProfileWidgetResult(projectId, c0, ref), done: false };
                      return obj19;
                    }
                  }
                } else {
                  const obj20 = { kind: "failed", projectId, guildId, title, subtitle: progressSubtitle(c10, closure_17), steps: obj17.buildConjureProgressSteps(stepLabels(c10, closure_17, c11), 1, undefined, 1), error: intl.formatToPlainString(onComplete(handoffDelayMs[9]).Up6Ssw, obj22) };
                  obj17 = closure_0(handoffDelayMs[16]);
                  intl = closure_0(handoffDelayMs[8]).intl;
                  obj22 = { reason: closure_18.reason };
                  updatePhase(obj20);
                  c6 = 0;
                  hasProfileWidgetResult = ref;
                  ref.current = false;
                  c8 = 3;
                  const obj23 = { value, done: true };
                  return obj23;
                }
              } else {
                c6 = 0;
                hasProfileWidgetResult = ref;
                ref.current = false;
                c8 = 3;
                const obj24 = { value, done: true };
                return obj24;
              }
            }
          } else if (5 === tmp4) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              ref.current = false;
              c8 = 3;
              const obj25 = { value, done: true };
              return obj25;
            } else {
              hasProfileWidgetResult = value;
              c6 = 0;
              ref.current = false;
              c8 = 3;
              const obj26 = { value: hasProfileWidgetResult, done: true };
              return obj26;
            }
          } else if (6 === tmp4) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              ref.current = false;
              c8 = 3;
              const obj29 = { value, done: true };
              return obj29;
            } else {
              appChannelId = value;
              hasProfileWidgetResult = sameAccount();
              if (hasProfileWidgetResult) {
                hasProfileWidgetResult = null;
                if (null != appChannelId) {
                  const obj10 = closure_0(handoffDelayMs[17]);
                  hasProfileWidgetResult = obj10.resolveConjureCopyDestination(projectId, guildId, appChannelId.appChannelId);
                }
                c20 = hasProfileWidgetResult;
                hasProfileWidgetResult = finishAndHandoff(projectId, guildId, closure_17, c20);
                c7 = 8;
                c8 = 1;
                const obj30 = { value: hasProfileWidgetResult, done: false };
                return obj30;
              } else {
                c6 = 0;
                hasProfileWidgetResult = ref;
                ref.current = false;
                c8 = 3;
                const obj33 = { value, done: true };
                return obj33;
              }
            }
          } else if (7 === tmp4) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              ref.current = false;
              c8 = 3;
              const obj34 = { value, done: true };
              return obj34;
            } else {
              hasProfileWidgetResult = sameAccount();
              if (hasProfileWidgetResult) {
                const obj6 = closure_0(handoffDelayMs[17]);
                closure_21 = obj6.resolveConjureCopyDestination(projectId, null);
                const tmp24 = null;
                hasProfileWidgetResult = finishAndHandoff(projectId, null, null, closure_21);
                c7 = 9;
                c8 = 1;
                const obj35 = { value: hasProfileWidgetResult, done: false };
                return obj35;
              } else {
                c6 = 0;
                hasProfileWidgetResult = ref;
                ref.current = false;
                c8 = 3;
                const obj36 = { value, done: true };
                return obj36;
              }
            }
          } else if (8 === tmp4) {
            if (arg0 === 1) {
              let num7 = 3;
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              ref.current = false;
              c8 = 3;
              const obj37 = { value, done: true };
              return obj37;
            } else {
              hasProfileWidgetResult = value;
              c6 = 0;
              ref.current = false;
              c8 = 3;
              const obj38 = { value: hasProfileWidgetResult, done: true };
              return obj38;
            }
          } else if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            ref.current = false;
            c8 = 3;
            const obj39 = { value, done: true };
            return obj39;
          } else {
            hasProfileWidgetResult = value;
            c6 = 0;
            let tmp8 = ref;
            ref.current = false;
            c8 = 3;
            obj = { value: hasProfileWidgetResult, done: true };
            return obj;
          }
        }
      } catch (tmp187) {
        ref = tmp187;
        if (0 === c6) {
          c8 = 3;
          throw tmp187;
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
