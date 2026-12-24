// Module ID: 8070
// Function ID: 8071
// Name: ConjurePlatformUtils
// Dependencies: [5, 5835, 2127, 5552, 5580, 8071, 6042, 8072, 1083, 5834, 8073, 2128, 12890, 6117, 13837, 8002, 15547, 8225, 14746, 15548, 15549, 15550, 15554, 15130, 2]
// Exports: inspectConjurePreviewPoint, setConjurePreviewFrameVisibility

// Module 8070 (ConjurePlatformUtils)
import BigFlagUtilsAll from "BigFlagUtils" /* 1083 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import OAuth2Scopes from "OAuth2Scopes" /* 6042 */;
import toastUtils from "toastUtils" /* 6117 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 8002 */;
import Constants from "Constants" /* 8071 */;
import ApplicationIntegrationType from "ApplicationIntegrationType" /* 8072 */;
import ApplicationUtils from "ApplicationUtils" /* 12890 */;
import PushNotificationDefault from "PushNotification" /* 13837 */;
import restartFrames from "restartFrames" /* 15130 */;
import conjurePreviewCall from "conjurePreviewCall" /* 15547 */;
import conjurePreviewNativeSurfaces from "conjurePreviewNativeSurfaces" /* 15550 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ActionSheetStore from "ActionSheetStore" /* 5835 */;
import AppStateStore from "AppStateStore" /* 2127 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import conjurePreviewControlLease from "conjurePreviewControlLease" /* 15549 */;
import conjurePreviewOperationSurfaces from "conjurePreviewOperationSurfaces" /* 15554 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c2, c5, dependencyMap, endResult, native;

function previewFrameIdentity(arg0) {
  const project = ConjureProjectStore.getProject(arg0);
  let prop;
  if (project != null) {
    prop = project.preview_application_id;
  }
  if (null == prop) {
    return null;
  } else {
    obj = conjurePreviewSurface;
    const conjureBuilderPreviewFrame = obj.getConjureBuilderPreviewFrame(prop);
    let iframeId = null;
    if (isLaunched(conjureBuilderPreviewFrame)) {
      iframeId = conjureBuilderPreviewFrame.data.iframeId;
    }
    return iframeId;
  }
}
function previewFrameHeld(arg0) {
  const project = ConjureProjectStore.getProject(arg0);
  let prop;
  if (project != null) {
    prop = project.preview_application_id;
  }
  let tmp3 = null;
  if (null != prop) {
    obj = conjurePreviewSurface;
    const conjureBuilderPreviewFrame = obj.getConjureBuilderPreviewFrame(prop);
    let tmp7 = null;
    if (null != conjureBuilderPreviewFrame) {
      tmp7 = { applicationId: prop, launched: isLaunched(conjureBuilderPreviewFrame) };
      const obj2 = { applicationId: prop, launched: isLaunched(conjureBuilderPreviewFrame) };
    }
    tmp3 = tmp7;
  }
  return null != tmp3;
}
function waitForPreviewFrameIdentity(arg0, arg1) {
  let resolved;
  _require = arg0;
  let closure_1 = arg1;
  obj = ConjureProjectStore;
  let project = ConjureProjectStore.getProject(arg0);
  let prop;
  if (project != null) {
    prop = project.preview_application_id;
  }
  let tmp3 = null;
  if (null != prop) {
    let tmp4 = _require;
    let obj2 = require("conjurePreviewSurface");
    let conjureBuilderPreviewFrame = obj2.getConjureBuilderPreviewFrame(prop);
    let iframeId = null;
    if (isLaunched(conjureBuilderPreviewFrame)) {
      iframeId = conjureBuilderPreviewFrame.data.iframeId;
    }
    tmp3 = iframeId;
  }
  if (null != tmp3) {
    resolved = Promise.resolve(tmp3);
  } else {
    let project1 = obj.getProject(arg0);
    let prop1;
    if (project1 != null) {
      prop1 = project1.preview_application_id;
    }
    let tmp10 = null;
    if (null != prop1) {
      let obj3 = require("conjurePreviewSurface");
      let conjureBuilderPreviewFrame1 = obj3.getConjureBuilderPreviewFrame(prop1);
      let tmp14 = null;
      if (null != conjureBuilderPreviewFrame1) {
        tmp14 = { applicationId: prop1, launched: isLaunched(conjureBuilderPreviewFrame1) };
        const obj4 = { applicationId: prop1, launched: isLaunched(conjureBuilderPreviewFrame1) };
      }
      tmp10 = tmp14;
    }
    if (null != tmp10) {
      const self = this;
      const self2 = this;
      resolved = new Promise((arg0) => {
        let closure_2;
        closure_0 = arg0;
        closure_1 = Date.now() + closure_1;
        const interval = setInterval(() => {
          project = project.getProject(closure_0);
          let prop;
          const tmp = closure_0;
          if (project != null) {
            prop = project.preview_application_id;
          }
          let tmp4 = null;
          if (null != prop) {
            obj = closure_0(closure_1_3[15]);
            const conjureBuilderPreviewFrame = obj.getConjureBuilderPreviewFrame(prop);
            let iframeId = null;
            if (closure_1_8(conjureBuilderPreviewFrame)) {
              iframeId = conjureBuilderPreviewFrame.data.iframeId;
            }
            tmp4 = iframeId;
          }
          let tmp10 = null != tmp4;
          if (!tmp10) {
            const _Date = Date;
            tmp10 = Date.now() >= closure_1;
          }
          if (!tmp10) {
            const project1 = ConjureProjectStore.getProject(tmp);
            let prop1;
            if (project1 != null) {
              prop1 = project1.preview_application_id;
            }
            let tmp16 = null;
            if (null != prop1) {
              const obj2 = conjurePreviewSurface;
              const conjureBuilderPreviewFrame1 = obj2.getConjureBuilderPreviewFrame(prop1);
              let tmp20 = null;
              if (null != conjureBuilderPreviewFrame1) {
                tmp20 = { applicationId: prop1, launched: isLaunched(conjureBuilderPreviewFrame1) };
                const obj3 = { applicationId: prop1, launched: isLaunched(conjureBuilderPreviewFrame1) };
              }
              tmp16 = tmp20;
            }
            tmp10 = null == tmp16;
          }
          if (tmp10) {
            const _clearInterval = clearInterval;
            clearInterval(closure_2);
            closure_0(tmp4);
          }
        }, 100);
      });
    } else {
      let tmp16 = globalThis;
      resolved = Promise.resolve(null);
    }
  }
  return resolved;
}
function callNativePreviewFrame(iframeId, arg1, arg2, arg3) {
  let closure_0;
  let closure_5;
  _require = arg1;
  let closure_1 = arg2;
  let closure_2 = arg3;
  obj = require("conjurePreviewCall");
  const previewCallTypesResult = obj.previewCallTypes(arg1);
  dependencyMap = previewCallTypesResult;
  const requests = previewCallTypesResult.requests;
  let closure_4 = requests.map((type) => {
    obj = { type, id: obj2.id };
    const merged = Object.assign(obj);
    return obj;
  });
  const obj2 = require("WebView");
  const webViewProxy = obj2.getWebViewProxy(iframeId);
  const timestamp = Date.now();
  const promise = new Promise((arg0, arg1) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    function cleanup() {
      clearTimeout(acks);
      if (null != c2) {
        const _clearInterval = clearInterval;
        clearInterval(c2);
      }
      closure_4.remove();
    }
    function post() {
      for (const item10005 of closure_4) {
        let injectJavaScript = cleanup.injectJavaScript;
        let tmp4 = obj(acks[18]);
        let injectJavaScriptResult = injectJavaScript(tmp4(item10005, c0(acks[18]).ANY_ORIGIN));
        let catchPromise = injectJavaScriptResult.catch(() => {

        });
        continue;
      }
    }
    obj2 = null;
    const acks = setTimeout(() => {
      clearTimeout(acks);
      if (null != c2) {
        const _clearInterval = clearInterval;
        clearInterval(c2);
      }
      closure_4.remove();
      const previewFrameCallTimeout = new conjurePreviewCall.PreviewFrameCallTimeout(c0, obj2.timeoutMs);
      closure_1(previewFrameCallTimeout);
    }, obj2.timeoutMs);
    closure_4 = cleanup.addOnMessageListener((data) => {
      try {
        const _JSON = JSON;
        const parsed = JSON.parse(data.data);
        obj = conjurePreviewCall;
        const tmp4 = require;
        const tmp7 = acks;
        const tmp8 = obj2;
        if (obj.isResultEnvelope(parsed, acks.acks, obj2.id)) {
          if (null != c2) {
            const _clearInterval = clearInterval;
            clearInterval(c2);
          }
          c2 = null;
        } else {
          const tmp4Result = tmp4(15547);
          if (tmp4Result.isResultEnvelope(parsed, tmp7.results, tmp8.id)) {
            cleanup();
            closure_0(parsed);
          }
        }
      } catch (err) {
      }
    });
    post();
    obj2 = setInterval(post, obj2.retryMs);
  });
  return promise;
}
let obj = function _relayPreviewCapture() {
  obj = _asyncToGenerator(async (id, arg1, arg2) => {
    let closure_5;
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
        let tmp45;
        try {
          let closure_3;
          let obj10;
          let spec;
          let onAccepted;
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
              id = closure_1;
              closure_3 = undefined;
              obj10 = undefined;
              tmp45 = undefined;
              spec = closure_2.spec;
              onAccepted = closure_2.onAccepted;
              if (true === closure_2.probe) {
                let str2 = "unavailable";
                if (previewFrameHeld(id)) {
                  str2 = "accepted";
                }
                c8 = 3;
                return { value: { status: str2 }, done: true };
              } else {
                let mode;
                if (spec != null) {
                  mode = spec.mode;
                }
                if ("widget" === mode) {
                  c8 = 3;
                  return { value: { status: "unavailable" }, done: true };
                } else {
                  c7 = 1;
                  c8 = 1;
                  const obj7 = { value: waitForPreviewFrameIdentity(id, require("conjurePreviewCall").PREVIEW_FRAME_WAIT_MS), done: false };
                  return obj7;
                }
              }
            }
          } else {
            if (1 === c7) {
              if (arg0 === 1) {
                c8 = 3;
                throw value;
              } else if (arg0 === 2) {
                c8 = 3;
                return { value, done: true };
              } else {
                closure_3 = value;
                if (null == closure_3) {
                  c8 = 3;
                  return { value: { status: "unavailable" }, done: true };
                } else if (null == onAccepted) {
                  obj10 = { uploadToken: "useEffect" };
                } else {
                  c7 = 2;
                  c8 = 1;
                  const obj11 = { value: onAccepted(), done: false };
                  return obj11;
                }
              }
            } else if (2 === c7) {
              if (arg0 === 1) {
                c8 = 3;
                throw value;
              } else {
                obj10 = value;
                if (arg0 === 2) {
                  c8 = 3;
                  return { value, done: true };
                }
              }
            } else if (3 === c7) {
              let obj13;
              c6 = 0;
              if (tmp45 instanceof closure_132_0(closure_132_3[16]).PreviewFrameCallTimeout) {
                obj13 = { status: "failed" };
              } else {
                obj13 = { status: "unavailable" };
              }
              c8 = 3;
              return { value: obj13, done: true };
            } else if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              c8 = 3;
              return { value, done: true };
            } else {
              tmp45 = value;
              if ("accepted" === tmp45.phase) {
                obj = { status: "accepted" };
              } else {
                obj = { status: "failed", code: tmp45.code, message: tmp45.error };
              }
              c6 = 0;
              c8 = 3;
              return { value: obj, done: true };
            }
            if (null == obj10) {
              c8 = 3;
              return { value: { status: "unavailable" }, done: true };
            } else {
              let obj20;
              c6 = 1;
              const tmp58 = closure_132_15;
              if (null == spec) {
                obj18 = {};
              } else {
                obj18 = { spec };
              }
              const obj19 = {};
              obj18 = Object.assign(obj18);
              if (null == obj10.uploadToken) {
                obj20 = {};
              } else {
                obj20 = { uploadToken: obj10.uploadToken };
              }
              const merged = Object.assign(obj20);
              const obj21 = { id, timeoutMs: closure_132_0(closure_132_3[16]).CAPTURE_NOW_TIMEOUT_MS, retryMs: obj18 };
              obj18 = closure_132_0(closure_132_3[16]).CAPTURE_NOW_RETRY_MS;
              c7 = 4;
              c8 = 1;
              const obj22 = { value: tmp58(closure_3, "capture-now", obj19, obj21), done: false };
              return obj22;
            }
          }
        } catch (tmp45) {
          if (0 === c6) {
            c8 = 3;
            throw tmp45;
          } else {
            c7 = 3;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _inspectConjurePreviewPoint() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    let closure_1 = value;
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
        return { value: "JSON", done: null };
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
            let closure_3 = tmp;
            let closure_2 = tmp4;
            closure_0 = undefined;
            const tmp20 = previewFrameIdentity(closure_0);
            const tmp18 = closure_1;
            if (null == tmp20) {
              c6 = 3;
              const obj4 = { value: { status: "failed" }, done: true };
              return obj4;
            } else {
              c4 = 1;
              const obj9 = require("conjureInspectPoint");
              const result = obj9.inspectPreviewPointRequest(tmp18);
              const obj5 = { id: "inspect-" + sum + "-" + Date.now(), timeoutMs: require("conjurePreviewCall").INSPECT_ANSWER_TIMEOUT_MS, retryMs: require("conjurePreviewCall").CONTROL_RETRY_MS };
              sum = sum + 1;
              const _Date = Date;
              const _HermesInternal = HermesInternal;
              c5 = 2;
              c6 = 1;
              const obj6 = { value: callNativePreviewFrame(tmp20, "control", result, obj5), done: false };
              return obj6;
            }
          }
        } else if (1 === c5) {
          c4 = 0;
          c6 = 3;
          const obj7 = { value: { status: "failed" }, done: true };
          return obj7;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c6 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else {
          closure_0 = value;
          c4 = 0;
          c6 = 3;
          const obj10 = { value: obj.inspectResultFromResponse(closure_0), done: true };
          obj = closure_131_0(closure_131_3[19]);
          return obj10;
        }
      } catch (tmp10) {
        if (0 === c4) {
          c6 = 3;
          throw tmp10;
        } else {
          c5 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _relayPreviewControl() {
  obj = _asyncToGenerator(async (arg0, id, arg2, arg3) => {
    let closure_6;
    let closure_7;
    let closure_0 = arg0;
    let closure_2 = arg2;
    let closure_3 = arg3;
    let c9 = 0;
    let c10 = 0;
    let c8 = 0;
    return (async (arg0, value, arg2, arg3) => {
      let obj20;
      if (c10 === 2) {
        c10 = 3;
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
        let tmp71;
        try {
          let closure_5;
          let tmp;
          c10 = 2;
          if (0 === c9) {
            if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 === 2) {
              c10 = 3;
              return { value, done: true };
            } else {
              closure_4 = undefined;
              closure_5 = undefined;
              tmp = undefined;
              tmp71 = undefined;
              native = undefined;
              if (previewFrameHeld(closure_0)) {
                const obj14 = require("conjurePreviewControlLease");
                closure_4 = obj14.acquireConjureControlLease(tmp101);
                native = 2;
                endResult = waitForPreviewFrameIdentity(tmp101, require("conjurePreviewCall").PREVIEW_FRAME_WAIT_MS);
                c9 = 3;
                c10 = 1;
                return { value: endResult, done: false };
              } else {
                c10 = 3;
                return { value: { status: "unavailable" }, done: true };
              }
            }
          } else if (1 === c9) {
            native = 0;
            endResult = closure_4();
            throw tmp71;
          } else if (2 === c9) {
            endResult = tmp71;
            native = 1;
            if (tmp71 instanceof closure_134_0(closure_134_3[16]).PreviewFrameCallTimeout) {
              endResult = { status: "failed", message: "the preview frame did not answer the control batch" };
            } else {
              endResult = { status: "unavailable" };
            }
            native = 0;
            closure_4();
            c10 = 3;
            return { value: endResult, done: true };
          } else if (3 === c9) {
            if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 === 2) {
              native = 0;
              closure_4();
              c10 = 3;
              return { value, done: true };
            } else {
              closure_5 = value;
              if (null == closure_5) {
                native = 0;
                closure_4();
                c10 = 3;
                return { value: { status: "unavailable" }, done: true };
              } else {
                endResult = undefined;
                if (closure_3 != null) {
                  endResult = closure_3();
                }
                c9 = 5;
                c10 = 1;
                return { value: endResult, done: false };
              }
            }
          } else if (4 === c9) {
            native = 2;
            endResult = tmp.end();
            throw tmp71;
          } else if (5 === c9) {
            if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 === 2) {
              native = 0;
              closure_4();
              c10 = 3;
              return { value, done: true };
            } else if (false === value) {
              native = 0;
              closure_4();
              c10 = 3;
              return { value: { status: "unavailable" }, done: true };
            } else {
              const obj18 = closure_134_0(closure_134_3[21]);
              tmp = obj18.beginNativeSurfaceSessionForFrame(closure_5);
              native = 3;
              const obj11 = { id, timeoutMs: obj20.controlAnswerTimeoutMs(closure_2), retryMs: closure_134_0(closure_134_3[16]).CONTROL_RETRY_MS };
              c9 = 6;
              c10 = 1;
              obj20 = closure_134_0(closure_134_3[16]);
              const obj12 = { value: closure_134_15(closure_5, "control", closure_2, obj11), done: false };
              return obj12;
            }
          } else if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            endResult = tmp;
            tmp.end();
            native = 0;
            closure_4();
            c10 = 3;
            return { value, done: true };
          } else {
            tmp71 = value;
            if (typeof tmp71.ok === "boolean") {
              const _Array = Array;
              endResult = Array.isArray;
              if (endResult(tmp71.results)) {
                let obj15;
                closure_4 = 0;
                endResult = [];
                closure_4 = HermesBuiltin.arraySpread(endResult, closure_134_22.drain(closure_0), closure_4);
                closure_4 = HermesBuiltin.arraySpread(endResult, tmp.drain(), closure_4);
                native = endResult;
                if (0 === native.length) {
                  obj15 = tmp71;
                } else {
                  obj15 = { native };
                  const merged = Object.assign(tmp71);
                  endResult = native;
                }
                endResult = { status: "completed", response: obj15 };
                tmp.end();
                native = 0;
                closure_4();
                c10 = 3;
                return { value: endResult, done: true };
              }
            }
            endResult = tmp;
            tmp.end();
            native = 0;
            closure_4();
            c10 = 3;
            return { value: { status: "failed", message: "the preview frame returned a malformed control result" }, done: true };
          }
        } catch (tmp71) {
          if (0 === native) {
            c10 = 3;
            throw tmp71;
          } else if (1 === native) {
            c9 = 1;
          } else if (2 === native) {
            c9 = 2;
          } else {
            c9 = 4;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
const isLaunched = FramesConstants.isLaunched;
const LocalNotificationTypes = Constants.LocalNotificationTypes;
const items = [OAuth2Scopes.OAuth2Scopes.BOT, OAuth2Scopes.OAuth2Scopes.APPLICATIONS_COMMANDS];
const ConjureAppInstallSheet = "ConjureAppInstallSheet";
let c17 = 0;
let c18 = 0;
let c21 = 0;
let result = conjurePreviewControlLease.subscribeConjureControlReleased(function(arg0) {
  let c0;
  let c3;
  let closure_5;
  let obj2;
  let sum;
  const project = ConjureProjectStore.getProject(arg0);
  let prop;
  if (project != null) {
    prop = project.preview_application_id;
  }
  let tmp3 = null;
  if (null != prop) {
    obj = require("conjurePreviewSurface");
    const conjureBuilderPreviewFrame = obj.getConjureBuilderPreviewFrame(prop);
    let iframeId = null;
    if (isLaunched(conjureBuilderPreviewFrame)) {
      iframeId = conjureBuilderPreviewFrame.data.iframeId;
    }
    tmp3 = iframeId;
  }
  if (null != tmp3) {
    ({ id: "control-end-" + sum + "-" + Date.now(), timeoutMs: require("conjurePreviewCall").CONTROL_END_TIMEOUT_MS, retryMs: require("conjurePreviewCall").CONTROL_RETRY_MS });
    sum = c21 + 1;
    c21 = sum;
    const _Date = Date;
    const _HermesInternal = HermesInternal;
    _require = "control-end";
    let closure_1 = {};
    const obj3 = require("conjurePreviewCall");
    const previewCallTypesResult = obj3.previewCallTypes("control-end");
    dependencyMap = previewCallTypesResult;
    const requests = previewCallTypesResult.requests;
    let closure_4 = requests.map((type) => {
      obj = { type, id: obj2.id };
      const merged = Object.assign(obj);
      return obj;
    });
    const obj4 = require("WebView");
    const webViewProxy = obj4.getWebViewProxy(tmp3);
    const _Date2 = Date;
    const timestamp = Date.now();
    const self = this;
    const self2 = this;
    const promise = new Promise((arg0, arg1) => {
      let closure_0 = arg0;
      let closure_1 = arg1;
      function cleanup() {
        clearTimeout(acks);
        if (null != c2) {
          const _clearInterval = clearInterval;
          clearInterval(c2);
        }
        closure_4.remove();
      }
      function post() {
        for (const item10005 of closure_4) {
          let injectJavaScript = cleanup.injectJavaScript;
          let tmp4 = obj(acks[18]);
          let injectJavaScriptResult = injectJavaScript(tmp4(item10005, c0(acks[18]).ANY_ORIGIN));
          let catchPromise = injectJavaScriptResult.catch(() => {

          });
          continue;
        }
      }
      obj2 = null;
      const acks = setTimeout(() => {
        clearTimeout(acks);
        if (null != c2) {
          const _clearInterval = clearInterval;
          clearInterval(c2);
        }
        closure_4.remove();
        const previewFrameCallTimeout = new conjurePreviewCall.PreviewFrameCallTimeout(c0, obj2.timeoutMs);
        closure_1(previewFrameCallTimeout);
      }, obj2.timeoutMs);
      closure_4 = cleanup.addOnMessageListener((data) => {
        try {
          const _JSON = JSON;
          const parsed = JSON.parse(data.data);
          obj = conjurePreviewCall;
          const tmp4 = require;
          const tmp7 = acks;
          const tmp8 = obj2;
          if (obj.isResultEnvelope(parsed, acks.acks, obj2.id)) {
            if (null != c2) {
              const _clearInterval = clearInterval;
              clearInterval(c2);
            }
            c2 = null;
          } else {
            const tmp4Result = tmp4(15547);
            if (tmp4Result.isResultEnvelope(parsed, tmp7.results, tmp8.id)) {
              cleanup();
              closure_0(parsed);
            }
          }
        } catch (err) {
        }
      });
      post();
      obj2 = setInterval(post, obj2.retryMs);
    });
    promise.catch(() => {

    });
  }
});
let closure_22 = conjurePreviewOperationSurfaces.createPreviewOperationSurfaces((arg0) => {
  let iframeId;
  obj = ConjureProjectStore;
  const project = ConjureProjectStore.getProject(arg0);
  let prop;
  if (project != null) {
    prop = project.preview_application_id;
  }
  let tmp3 = null;
  if (null != prop) {
    const obj2 = iframeId(8002);
    const conjureBuilderPreviewFrame = obj2.getConjureBuilderPreviewFrame(prop);
    let tmp7 = null;
    if (null != conjureBuilderPreviewFrame) {
      tmp7 = { applicationId: prop, launched: isLaunched(conjureBuilderPreviewFrame) };
      const obj3 = { applicationId: prop, launched: isLaunched(conjureBuilderPreviewFrame) };
    }
    tmp3 = tmp7;
  }
  let launched;
  if (tmp3 != null) {
    launched = tmp3.launched;
  }
  let tmp10 = null;
  if (true === launched) {
    tmp10 = { applicationId: tmp3.applicationId };
    const obj4 = { applicationId: tmp3.applicationId };
  }
  if (null == tmp10) {
    return null;
  } else {
    const project1 = obj.getProject(arg0);
    let prop1;
    if (project1 != null) {
      prop1 = project1.preview_application_id;
    }
    let tmp12 = null;
    if (null != prop1) {
      const obj5 = iframeId(8002);
      const conjureBuilderPreviewFrame1 = obj5.getConjureBuilderPreviewFrame(prop1);
      iframeId = null;
      if (isLaunched(conjureBuilderPreviewFrame1)) {
        iframeId = conjureBuilderPreviewFrame1.data.iframeId;
      }
      tmp12 = iframeId;
    }
    iframeId = tmp12;
    return {
      identity: tmp12,
      dismiss() {

        },
      open() {
          obj = conjurePreviewNativeSurfaces;
          return obj.beginNativeSurfaceSessionForFrame(iframeId, { beneathBatches: true });
        }
    };
  }
});
obj = {
  openConjureAppInstallModal(arg0) {
    let application;
    let applicationId;
    let closure_129_0;
    let deserializeResult;
    let guildId;
    let openLazyResult;
    let scopes;
    ({ application, onClose: closure_129_0 } = arg0);
    let c1 = false;
    let oauth2InstallParams;
    ({ applicationId, guildId } = arg0);
    if (application != null) {
      const integrationTypesConfig = application.integrationTypesConfig;
      if (integrationTypesConfig != null) {
        let tmp2 = require;
        const tmp3 = dependencyMap;
        const tmp4 = integrationTypesConfig[ApplicationIntegrationType.ApplicationIntegrationType.GUILD_INSTALL];
        if (tmp4 != null) {
          oauth2InstallParams = tmp4.oauth2InstallParams;
        }
      }
    }
    if (oauth2InstallParams == null) {
      let installParams;
      if (application != null) {
        installParams = application.installParams;
      }
      oauth2InstallParams = installParams;
    }
    obj = {
      clientId: applicationId,
      guildId,
      disableGuildSelect: true,
      integrationType: ApplicationIntegrationType.ApplicationIntegrationType.GUILD_INSTALL,
      scopes,
      permissions: deserializeResult,
      callback(arg0) {
        const tmp2 = c1;
        if (!tmp2) {
          c1 = true;
          if (closure_1_0 != null) {
            tmp3(true !== tmp);
          }
        }
        return true;
      },
      dismissOAuthModal() {
        const timerId = setTimeout(() => {
          const tmp = c1;
          if (!tmp) {
            c1 = true;
            if (closure_1_0 != null) {
              tmp2(false);
            }
          }
        }, 1000);
      }
    };
    scopes = undefined;
    const tmp7 = dependencyMap;
    if (oauth2InstallParams != null) {
      scopes = oauth2InstallParams.scopes;
    }
    if (scopes == null) {
      scopes = items;
    }
    let permissions;
    if (oauth2InstallParams != null) {
      permissions = oauth2InstallParams.permissions;
    }
    deserializeResult = undefined;
    if (null != permissions) {
      const deserializer = BigFlagUtilsAll;
      deserializeResult = deserializer.deserialize(oauth2InstallParams.permissions);
    }
    if (ActionSheetStore.isOpen()) {
      const openLazy = ActionSheetActionCreatorsDefault.openLazy;
      const obj2 = { sheetKey: ConjureAppInstallSheet, disableHapticOnOpen: true };
      const tmp17 = asyncRequire(8073, tmp7.paths);
      const merged = Object.assign(obj);
      openLazyResult = openLazy(tmp17, ConjureAppInstallSheet, obj2, "stack");
    } else {
      const tmp6Result = ApplicationUtils;
      tmp6Result.openOAuth2Modal(obj);
      openLazyResult = Promise.resolve();
    }
    return openLazyResult;
  },
  showToast(arg0) {
    obj = toastUtils;
    obj.showToast(arg0);
  },
  isWindowFocused() {
    return "active" === AppStateStore.getState();
  },
  areTurnNotificationsDisabled() {
    return false;
  },
  presentTurnNotification(arg0) {
    let body;
    let guildId;
    let obj3;
    let projectId;
    let title;
    if ("active" === AppStateStore.getState()) {
      ({ projectId, guildId } = arg0);
      ({ title, body } = arg0);
      const obj2 = { category: "local", alertTitle: title, alertBody: body, userInfo: obj3 };
      obj3 = { type: LocalNotificationTypes.CONJURE, projectId, channel_id: projectId };
      const presentLocalNotification = PushNotificationDefault.presentLocalNotification;
      PushNotificationDefault;
      if (null != guildId) {
        obj = { guildId };
        const obj4 = { guildId };
      } else {
        obj = {};
      }
      const merged = Object.assign(obj);
      const result = presentLocalNotification(obj2);
    }
  },
  relayPreviewCapture() {
    return obj(...arguments);
  },
  relayPreviewControl() {
    return obj(...arguments);
  },
  abortPreviewControl(projectId) {
    let c0;
    let c3;
    let closure_5;
    let obj2;
    let sum;
    const project = ConjureProjectStore.getProject(projectId);
    let prop;
    if (project != null) {
      prop = project.preview_application_id;
    }
    let tmp3 = null;
    if (null != prop) {
      obj = require("conjurePreviewSurface");
      const conjureBuilderPreviewFrame = obj.getConjureBuilderPreviewFrame(prop);
      let iframeId = null;
      if (isLaunched(conjureBuilderPreviewFrame)) {
        iframeId = conjureBuilderPreviewFrame.data.iframeId;
      }
      tmp3 = iframeId;
    }
    if (null != tmp3) {
      ({ id: "control-abort-" + sum + "-" + Date.now(), timeoutMs: require("conjurePreviewCall").CONTROL_END_TIMEOUT_MS, retryMs: require("conjurePreviewCall").CONTROL_RETRY_MS });
      sum = c21 + 1;
      c21 = sum;
      const _Date = Date;
      const _HermesInternal = HermesInternal;
      _require = "control-abort";
      let closure_1 = {};
      const obj3 = require("conjurePreviewCall");
      const previewCallTypesResult = obj3.previewCallTypes("control-abort");
      dependencyMap = previewCallTypesResult;
      const requests = previewCallTypesResult.requests;
      let closure_4 = requests.map((type) => {
        obj = { type, id: obj2.id };
        const merged = Object.assign(obj);
        return obj;
      });
      const obj4 = require("WebView");
      const webViewProxy = obj4.getWebViewProxy(tmp3);
      const _Date2 = Date;
      const timestamp = Date.now();
      const self = this;
      const self2 = this;
      const promise = new Promise((arg0, arg1) => {
        let closure_0 = arg0;
        let closure_1 = arg1;
        function cleanup() {
          clearTimeout(acks);
          if (null != c2) {
            const _clearInterval = clearInterval;
            clearInterval(c2);
          }
          closure_4.remove();
        }
        function post() {
          for (const item10005 of closure_4) {
            let injectJavaScript = cleanup.injectJavaScript;
            let tmp4 = obj(acks[18]);
            let injectJavaScriptResult = injectJavaScript(tmp4(item10005, c0(acks[18]).ANY_ORIGIN));
            let catchPromise = injectJavaScriptResult.catch(() => {

            });
            continue;
          }
        }
        obj2 = null;
        const acks = setTimeout(() => {
          clearTimeout(acks);
          if (null != c2) {
            const _clearInterval = clearInterval;
            clearInterval(c2);
          }
          closure_4.remove();
          const previewFrameCallTimeout = new conjurePreviewCall.PreviewFrameCallTimeout(c0, obj2.timeoutMs);
          closure_1(previewFrameCallTimeout);
        }, obj2.timeoutMs);
        closure_4 = cleanup.addOnMessageListener((data) => {
          try {
            const _JSON = JSON;
            const parsed = JSON.parse(data.data);
            obj = conjurePreviewCall;
            const tmp4 = require;
            const tmp7 = acks;
            const tmp8 = obj2;
            if (obj.isResultEnvelope(parsed, acks.acks, obj2.id)) {
              if (null != c2) {
                const _clearInterval = clearInterval;
                clearInterval(c2);
              }
              c2 = null;
            } else {
              const tmp4Result = tmp4(15547);
              if (tmp4Result.isResultEnvelope(parsed, tmp7.results, tmp8.id)) {
                cleanup();
                closure_0(parsed);
              }
            }
          } catch (err) {
          }
        });
        post();
        obj2 = setInterval(post, obj2.retryMs);
      });
      promise.catch(() => {

      });
    }
  },
  releasePreviewControl(projectId) {
    obj = conjurePreviewControlLease;
    const result = obj.releaseConjureControlLeases(projectId);
  },
  beginPreviewOperation(projectId) {
    closure_22.begin(projectId);
  },
  endPreviewOperation(projectId) {
    closure_22.end(projectId);
  },
  reloadAppFrames(application_id, refresh) {
    refresh = undefined;
    if (refresh != null) {
      refresh = refresh.refresh;
    }
    let tmp2;
    if (undefined !== refresh) {
      tmp2 = { refresh: refresh.refresh };
      obj = { refresh: refresh.refresh };
    }
    const obj2 = restartFrames;
    obj2.restartAppFrames(application_id, tmp2);
  }
};
const result1 = size.fileFinishedImporting("modules/conjure/shared/ConjurePlatformUtils.native.tsx");

export default obj;
export function setConjurePreviewFrameVisibility(iframeId, visible) {
  let c0;
  let c3;
  let closure_5;
  const sum = c17 + 1;
  c17 = sum;
  obj = { revision: sum, visible };
  let obj2 = { id: "visibility-" + sum, timeoutMs: 15000, retryMs: require("conjurePreviewCall").CONTROL_RETRY_MS };
  _require = "set-visibility";
  const obj3 = require("conjurePreviewCall");
  const previewCallTypesResult = obj3.previewCallTypes("set-visibility");
  dependencyMap = previewCallTypesResult;
  const requests = previewCallTypesResult.requests;
  let closure_4 = requests.map((type) => {
    obj = { type, id: obj2.id };
    const merged = Object.assign(obj);
    return obj;
  });
  const obj4 = require("WebView");
  const webViewProxy = obj4.getWebViewProxy(iframeId);
  const timestamp = Date.now();
  const promise = new Promise((arg0, arg1) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    function cleanup() {
      clearTimeout(acks);
      if (null != c2) {
        const _clearInterval = clearInterval;
        clearInterval(c2);
      }
      closure_4.remove();
    }
    function post() {
      for (const item10005 of closure_4) {
        let injectJavaScript = cleanup.injectJavaScript;
        let tmp4 = obj(acks[18]);
        let injectJavaScriptResult = injectJavaScript(tmp4(item10005, c0(acks[18]).ANY_ORIGIN));
        let catchPromise = injectJavaScriptResult.catch(() => {

        });
        continue;
      }
    }
    obj2 = null;
    const acks = setTimeout(() => {
      clearTimeout(acks);
      if (null != c2) {
        const _clearInterval = clearInterval;
        clearInterval(c2);
      }
      closure_4.remove();
      const previewFrameCallTimeout = new conjurePreviewCall.PreviewFrameCallTimeout(c0, obj2.timeoutMs);
      closure_1(previewFrameCallTimeout);
    }, obj2.timeoutMs);
    closure_4 = cleanup.addOnMessageListener((data) => {
      try {
        const _JSON = JSON;
        const parsed = JSON.parse(data.data);
        obj = conjurePreviewCall;
        const tmp4 = require;
        const tmp7 = acks;
        const tmp8 = obj2;
        if (obj.isResultEnvelope(parsed, acks.acks, obj2.id)) {
          if (null != c2) {
            const _clearInterval = clearInterval;
            clearInterval(c2);
          }
          c2 = null;
        } else {
          const tmp4Result = tmp4(15547);
          if (tmp4Result.isResultEnvelope(parsed, tmp7.results, tmp8.id)) {
            cleanup();
            closure_0(parsed);
          }
        }
      } catch (err) {
      }
    });
    post();
    obj2 = setInterval(post, obj2.retryMs);
  });
  let catchPromise = promise.catch(() => {

  });
}
export function inspectConjurePreviewPoint() {
  return obj(...arguments);
}
