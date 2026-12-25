// Module ID: 19868
// Function ID: 19869
// Name: createConjureVibeyardLinkProject
// Dependencies: [5, 8038, 7999, 1114, 4499, 11056, 11074, 572, 7986, 7994, 11044, 11050, 11076, 2]
// Exports: default

// Module 19868 (createConjureVibeyardLinkProject)
import ConjureConnectionStore2 from "ConjureConnectionStore" /* 8038 */;
import ConjurePublishActionCreators from "ConjurePublishActionCreators" /* 11056 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7999 */;
import size from "module_2" /* 2 */;

let closure_3, closure_4, closure_5, connState, dispatch, externalAppName, guild_id, message, name, opened, projectId, v0;

let obj = function _finishLinkedChannelRefresh() {
  obj = _asyncToGenerator(async (projectId, arg1, arg2) => {
    let closure_1 = arg1;
    let closure_2 = arg2;
    let c7 = 0;
    let c8 = 0;
    let c6 = 0;
    return (async (arg0, value, arg2) => {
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
          c8 = 2;
          if (0 === c7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              return { value, done: true };
            } else {
              closure_4 = tmp;
              c6 = 3;
              const obj10 = ConjurePublishActionCreators;
              dispatch = obj10.refreshPublishedProject(projectId, { isPreview: false });
              c7 = 4;
              c8 = 1;
              return { value: dispatch, done: false };
            }
          } else if (1 === c7) {
            c6 = 0;
            const obj7 = { type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId, pending: false };
            const obj8 = closure_132_1(closure_132_2[7]);
            dispatch = obj8.dispatch(obj7);
            throw closure_5;
          } else {
            if (2 === c7) {
              c6 = 1;
            } else {
              if (3 === c7) {
                c6 = 2;
                dispatch = closure_2;
                if (!dispatch) {
                  const obj5 = closure_132_0(closure_132_2[6]);
                  dispatch = obj5.waitForAppChannel(projectId, closure_1);
                  c7 = 5;
                  c8 = 1;
                  return { value: dispatch, done: false };
                }
              } else if (4 === c7) {
                if (arg0 === 1) {
                  c8 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c6 = 0;
                  const obj11 = { type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId, pending: false };
                  const obj2 = closure_132_1(closure_132_2[7]);
                  obj2.dispatch(obj11);
                  c8 = 3;
                  return { value, done: true };
                } else {
                  c6 = 2;
                }
              } else if (arg0 === 1) {
                c8 = 3;
                throw value;
              } else if (arg0 === 2) {
                c6 = 0;
                const obj13 = { type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId, pending: false };
                const obj14 = closure_132_1(closure_132_2[7]);
                obj14.dispatch(obj13);
                c8 = 3;
                return { value, done: true };
              }
              c6 = 1;
            }
            c6 = 0;
            dispatch = closure_132_1(closure_132_2[7]).dispatch;
            const obj15 = { type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId, pending: false };
            closure_132_1(closure_132_2[7]);
            dispatch(obj15);
            c8 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp36) {
          closure_5 = tmp36;
          if (0 === c6) {
            c8 = 3;
            throw tmp36;
          } else if (1 === c6) {
            c7 = 1;
          } else if (2 === c6) {
            c7 = 2;
          } else {
            c7 = 3;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _createConjureVibeyardLinkProject() {
  obj = _asyncToGenerator(async (guild_id) => {
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    const iter = (async function(arg0, value) {
      let c0;
      let c1;
      let c2;
      let c3;
      let c4;
      let obj11;
      let obj18;
      let publishApprovalUrl;
      function waitForConnectionOpen(value) {
        let resolved;
        let closure_0 = value;
        connState = connState.getConnState(value);
        if ("open" === connState) {
          resolved = Promise.resolve();
        } else {
          if ("closed" !== connState) {
            if ("failed" !== connState) {
              let tmp2 = globalThis;
              let self = this;
              let self2 = this;
              resolved = new Promise((arg0, arg1) => {
                let closure_2;
                let closure_0 = arg0;
                let closure_1 = arg1;
                function onChange() {
                  connState = v0.getConnState(closure_0);
                  if ("open" === connState) {
                    const _clearTimeout2 = clearTimeout;
                    clearTimeout(closure_2);
                    v0.removeChangeListener(onChange);
                    closure_0();
                  } else {
                    const tmp2 = "closed" !== connState && "failed" !== connState;
                    if (!tmp2) {
                      const _clearTimeout = clearTimeout;
                      clearTimeout(closure_2);
                      v0.removeChangeListener(onChange);
                      const _Error = Error;
                      const intl = guild_id(name[3]).intl;
                      const self = this;
                      const self2 = this;
                      const error = new Error(intl.string(externalAppName(name[4]).dHvDZJ));
                      closure_1(error);
                    }
                  }
                }
                const timeout = setTimeout(() => {
                  clearTimeout(closure_2);
                  v0.removeChangeListener(onChange);
                  const intl = guild_id(name[3]).intl;
                  const error = new Error(intl.string(externalAppName(name[4]).dHvDZJ));
                  closure_1(error);
                }, 15000);
                connState.addChangeListener(onChange);
              });
            }
          }
          let _Error = Error;
          let intl = closure_0(closure_2[3]).intl;
          const self3 = this;
          const self4 = this;
          let error = new Error(intl.string(closure_1(closure_2[4]).dHvDZJ));
          resolved = reject(error);
        }
        return resolved;
      }
      function finishLinkedChannelRefresh() {
        return closure_1_7(...arguments);
      }
      if (c6 === 2) {
        c6 = 3;
        const str = "Generator functions may not be called on executing generators";
        throw new TypeError("Generator functions may not be called on executing generators");
      } else {
        const str2 = "vibeyard_link";
        if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            return { value, done: true };
          } else {
            return { value: "JSON", done: null };
          }
        } else {
          try {
            let closure_1;
            let closure_7;
            let closure_8;
            c6 = 2;
            const tmp4 = c5;
            if (0 === c5) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c6 = 3;
                return { value, done: true };
              } else {
                let closure_2 = tmp;
                closure_1 = tmp4;
                guild_id = undefined;
                externalAppName = undefined;
                name = undefined;
                c3 = undefined;
                v0 = undefined;
                ({ guildId: c0, externalAppName: c1, projectName: c2, onApprovalRequired: c3, onLinked: c4, onLateFailure: c5 } = closure_0);
                projectId = undefined;
                closure_7 = undefined;
                closure_8 = undefined;
                message = undefined;
                c5 = 1;
                c6 = 1;
                return { value: "formatToPlainString", done: true };
              }
            } else if (1 === tmp4) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c6 = 3;
                return { value, done: true };
              } else {
                v0 = 1;
                c5 = 4;
                c6 = 1;
                const obj6 = { guild_id, name };
                const obj7 = { value: obj18.createProject(obj6), done: false };
                obj18 = closure_130_0(closure_130_2[8]);
                return obj7;
              }
            } else if (2 === tmp4) {
              v0 = 0;
              let closure_10 = closure_3;
              const _Error4 = Error;
              const self5 = this;
              const self6 = this;
              const obj17 = closure_130_0(closure_130_2[9]);
              let error = new Error(obj17.getConjureCreateErrorMessage(closure_10));
              throw error;
            } else if (3 === tmp4) {
              v0 = 0;
              message = closure_3;
              const _Error3 = Error;
              if (message instanceof Error) {
                message = message.message;
              } else {
                let intl = closure_130_0(closure_130_2[3]).intl;
                message = intl.string(closure_130_1(closure_130_2[4]).gMWZeG);
              }
              if (closure_7.opened) {
                const obj8 = { type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId, message };
                const obj13 = closure_130_1(closure_130_2[7]);
                obj13.dispatch(obj8);
                if (c5 != null) {
                  tmp73(message);
                }
                c6 = 3;
                return { value: { projectId, openedOnApproval: true }, done: true };
              } else {
                v0 = 4;
                c5 = 9;
                c6 = 1;
                const obj12 = { value: obj11.deleteProject(projectId), done: false };
                obj11 = closure_130_0(closure_130_2[8]);
                return obj12;
              }
            } else {
              let onApproval;
              if (4 === tmp4) {
                if (arg0 === 1) {
                  c6 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  v0 = 0;
                  c6 = 3;
                  return { value, done: true };
                } else {
                  projectId = value;
                  closure_7 = { opened: false };
                  v0 = 2;
                  onApproval = function onApproval() {
                    opened = opened.opened || null == publishApprovalUrl.getPublishApprovalUrl(closure_6);
                    if (!opened) {
                      opened.opened = true;
                      if (c3 != null) {
                        tmp5(closure_6);
                      }
                    }
                  };
                  closure_130_5(projectId);
                  c5 = 5;
                  c6 = 1;
                  const obj15 = { value: waitForConnectionOpen(projectId), done: false };
                  return obj15;
                }
              } else if (5 === tmp4) {
                if (arg0 === 1) {
                  c6 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  v0 = 0;
                  c6 = 3;
                  return { value, done: true };
                } else {
                  closure_130_6.addChangeListener(onApproval);
                  v0 = 3;
                  c5 = 7;
                  c6 = 1;
                  const obj19 = { externalAppName };
                  const obj24 = closure_130_0(closure_130_2[10]);
                  const obj20 = { value: obj24.publishProject(projectId, "vibeyard_link", obj19, { adds: true }), done: false };
                  return obj20;
                }
              } else if (6 === tmp4) {
                v0 = 2;
                closure_130_6.removeChangeListener(onApproval);
                throw closure_3;
              } else if (7 === tmp4) {
                if (arg0 === 1) {
                  c6 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  closure_130_6.removeChangeListener(onApproval);
                  v0 = 0;
                  c6 = 3;
                  return { value, done: true };
                } else {
                  closure_8 = value;
                  v0 = 2;
                  closure_130_6.removeChangeListener(onApproval);
                  if (true !== closure_8.ok) {
                    let self3 = this;
                    let self4 = this;
                    const conjurePublishWorkerError = new closure_130_0(closure_130_2[11]).ConjurePublishWorkerError(closure_130_1(closure_130_2[12])(closure_8));
                    throw conjurePublishWorkerError;
                  } else {
                    if (v0 != null) {
                      const tmp10 = v0();
                    }
                    const obj22 = { type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId, pending: true };
                    const obj2 = closure_130_1(closure_130_2[7]);
                    obj2.dispatch(obj22);
                    finishLinkedChannelRefresh(projectId, guild_id, true === closure_8.channel_skipped);
                    v0 = 0;
                    c6 = 3;
                    return { value: { projectId, openedOnApproval: closure_7.opened }, done: true };
                  }
                }
              } else {
                let error1;
                if (8 === tmp4) {
                  v0 = 0;
                } else if (arg0 === 1) {
                  c6 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  v0 = 0;
                  c6 = 3;
                  return { value, done: true };
                } else {
                  v0 = 0;
                }
                const tmp5 = closure_1;
                let _Error = Error;
                if (message instanceof Error) {
                  error1 = message;
                } else {
                  const _Error2 = Error;
                  let self = this;
                  let self2 = this;
                  error1 = new Error(message);
                }
                throw error1;
              }
            }
          } catch (tmp94) {
            closure_3 = tmp94;
            if (0 === v0) {
              c6 = 3;
              throw tmp94;
            } else if (1 === v0) {
              c5 = 2;
            } else if (2 === v0) {
              c5 = 3;
            } else if (3 === v0) {
              c5 = 6;
            } else {
              c5 = 8;
            }
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
const ensureConnection = ConjureConnectionStore2.ensureConnection;
const result = size.fileFinishedImporting("modules/conjure/create/createConjureVibeyardLinkProject.tsx");

export default function createConjureVibeyardLinkProject() {
  return obj(...arguments);
};
