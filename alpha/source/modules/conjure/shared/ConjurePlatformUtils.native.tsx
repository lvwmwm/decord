// Module ID: 8070
// Function ID: 8071
// Name: ConjurePlatformUtils
// Dependencies: [5, 5835, 2127, 5552, 5580, 8071, 6042, 8072, 1083, 5834, 8073, 2128, 12890, 6117, 13837, 8002, 15547, 8225, 14746, 15548, 15549, 15550, 15551, 15555, 15130, 2]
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
import conjurePreviewControlRequests from "conjurePreviewControlRequests" /* 15550 */;
import conjurePreviewNativeSurfaces from "conjurePreviewNativeSurfaces" /* 15551 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import ActionSheetStore from "ActionSheetStore" /* 5835 */;
import AppStateStore from "AppStateStore" /* 2127 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import conjurePreviewControlLease from "conjurePreviewControlLease" /* 15549 */;
import conjurePreviewOperationSurfaces from "conjurePreviewOperationSurfaces" /* 15555 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c2, closure_4, closure_7, timeoutMs;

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
function callNativePreviewFrame(iframeId, arg1, arg2, signal) {
  let closure_0;
  let closure_6;
  _require = arg1;
  let closure_1 = arg2;
  let closure_2 = signal;
  signal = signal.signal;
  obj = require("conjurePreviewCall");
  const previewCallTypesResult = obj.previewCallTypes(arg1);
  _asyncToGenerator = previewCallTypesResult;
  const requests = previewCallTypesResult.requests;
  let closure_5 = requests.map((type) => {
    obj = { type, id: obj.id };
    const merged = Object.assign(closure_1);
    return obj;
  });
  const obj2 = require("WebView");
  const webViewProxy = obj2.getWebViewProxy(iframeId);
  const timestamp = Date.now();
  const promise = new Promise((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    function cleanup() {
      clearTimeout(acks);
      if (null != c2) {
        const _clearInterval = clearInterval;
        clearInterval(c2);
      }
      closure_5.remove();
      obj = signal;
      if (signal != null) {
        const removed = obj.removeEventListener("abort", onStop);
      }
    }
    function onStop() {
      const tmp = c3;
      if (!tmp) {
        const _clearTimeout = clearTimeout;
        clearTimeout(acks);
        if (null != c2) {
          const _clearInterval = clearInterval;
          clearInterval(c2);
        }
        closure_5.remove();
        obj = signal;
        if (signal != null) {
          const removed = obj.removeEventListener("abort", onStop);
        }
        const self = this;
        const self2 = this;
        const previewFrameCallStopped = new closure_3_0(closure_3_3[16]).PreviewFrameCallStopped(c0);
        closure_1(previewFrameCallStopped);
      }
    }
    timeoutMs = null;
    let c3 = false;
    let tmp = timeoutMs;
    const acks = setTimeout(() => {
      clearTimeout(acks);
      if (null != c2) {
        const _clearInterval = clearInterval;
        clearInterval(c2);
      }
      closure_5.remove();
      if (signal != null) {
        const removed = obj.removeEventListener("abort", onStop);
      }
      const previewFrameCallTimeout = new closure_3_0(closure_3_3[16]).PreviewFrameCallTimeout(c0, obj.timeoutMs);
      closure_1(previewFrameCallTimeout);
    }, timeoutMs.timeoutMs);
    closure_5 = cleanup.addOnMessageListener((data) => {
      try {
        const _JSON = JSON;
        const parsed = JSON.parse(data.data);
        obj = closure_3_0(closure_3_3[16]);
        const tmp4 = closure_3_0;
        const tmp5 = closure_3_3;
        const tmp7 = acks;
        const tmp8 = obj;
        if (obj.isResultEnvelope(parsed, acks.acks, obj.id)) {
          c3 = true;
          if (null != c2) {
            const _clearInterval = clearInterval;
            clearInterval(c2);
          }
          c2 = null;
        } else {
          const tmp4Result = tmp4(tmp5[16]);
          if (tmp4Result.isResultEnvelope(parsed, tmp7.results, tmp8.id)) {
            cleanup();
            closure_0(parsed);
          }
        }
      } catch (err) {
      }
    });
    obj = c3;
    if (c3 != null) {
      const listener = obj.addEventListener("abort", onStop, { once: true });
    }
    function post() {
      for (const item10005 of closure_5) {
        let injectJavaScript = cleanup.injectJavaScript;
        let tmp4 = closure_1(signal[18]);
        let injectJavaScriptResult = injectJavaScript(tmp4(item10005, c0(signal[18]).ANY_ORIGIN));
        let catchPromise = injectJavaScriptResult.catch(() => {

        });
        continue;
      }
    }
    post();
    if (null != tmp.retryMs) {
      const _setInterval = setInterval;
      timeoutMs = setInterval(post, tmp.retryMs);
    }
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
    let closure_0 = arg0;
    let closure_2 = arg2;
    let closure_3 = arg3;
    let c9 = 0;
    let c10 = 0;
    let c8 = 0;
    return (async (arg0, value, arg2, arg3) => {
      let c5;
      let c6;
      let c7;
      let obj8;
      let tmp;
      let tmp3;
      if (c10 === 2) {
        c10 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          obj = { value, done: true };
          return obj;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          let closure_8;
          let closure_9;
          let closure_10;
          let STOPPED_CONTROL_ACK;
          c10 = 2;
          let tmp4 = c9;
          if (0 === c9) {
            if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 === 2) {
              c10 = 3;
              let obj2 = { value, done: true };
              return obj2;
            } else {
              closure_6 = tmp;
              closure_4 = undefined;
              signal = undefined;
              tmp = undefined;
              closure_8 = undefined;
              closure_9 = undefined;
              closure_10 = undefined;
              STOPPED_CONTROL_ACK = undefined;
              const tmp150 = id;
              if (previewFrameHeld(closure_0)) {
                const obj19 = require("conjurePreviewControlLease");
                closure_4 = obj19.acquireConjureControlLease(tmp149);
                const obj20 = require("conjurePreviewControlRequests");
                const result = obj20.beginConjureControlRequest(tmp150);
                ({ signal: c5, isStopped: c6, finish: c7 } = result);
                c8 = 2;
                STOPPED_CONTROL_ACK = waitForPreviewFrameIdentity(tmp149, require("conjurePreviewCall").PREVIEW_FRAME_WAIT_MS);
                c9 = 3;
                c10 = 1;
                let obj3 = { value: STOPPED_CONTROL_ACK, done: false };
                return obj3;
              } else {
                c10 = 3;
                return { value: { status: "unavailable" }, done: true };
              }
            }
          } else if (1 === tmp4) {
            c8 = 0;
            tmp133();
            STOPPED_CONTROL_ACK = closure_4();
            throw closure_7;
          } else if (2 === tmp4) {
            c8 = 1;
            let closure_12 = closure_7;
            STOPPED_CONTROL_ACK = closure_12;
            if (closure_12 instanceof closure_134_0(closure_134_3[16]).PreviewFrameCallStopped) {
              STOPPED_CONTROL_ACK = closure_134_0(closure_134_3[21]).STOPPED_CONTROL_ACK;
            } else {
              STOPPED_CONTROL_ACK = closure_12;
              if (closure_12 instanceof closure_134_0(closure_134_3[16]).PreviewFrameCallTimeout) {
                STOPPED_CONTROL_ACK = { status: "failed", message: "the preview frame did not answer the control batch" };
              } else {
                STOPPED_CONTROL_ACK = { status: "unavailable" };
              }
            }
            c8 = 0;
            tmp133();
            closure_4();
            c10 = 3;
            return { value: STOPPED_CONTROL_ACK, done: true };
          } else if (3 === tmp4) {
            if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 0;
              STOPPED_CONTROL_ACK = tmp133();
              closure_4();
              c10 = 3;
              return { value, done: true };
            } else {
              closure_8 = value;
              if (tmp()) {
                STOPPED_CONTROL_ACK = closure_134_0(closure_134_3[21]).STOPPED_CONTROL_ACK;
                c8 = 0;
                tmp133();
                closure_4();
                c10 = 3;
                return { value: STOPPED_CONTROL_ACK, done: true };
              } else if (null == closure_8) {
                c8 = 0;
                STOPPED_CONTROL_ACK = tmp133();
                closure_4();
                c10 = 3;
                return { value: { status: "unavailable" }, done: true };
              } else {
                STOPPED_CONTROL_ACK = undefined;
                if (closure_3 != null) {
                  STOPPED_CONTROL_ACK = closure_3();
                }
                c9 = 4;
                c10 = 1;
                return { value: STOPPED_CONTROL_ACK, done: false };
              }
            }
          } else if (4 === tmp4) {
            if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 0;
              STOPPED_CONTROL_ACK = tmp133();
              closure_4();
              c10 = 3;
              return { value, done: true };
            } else if (false === value) {
              c8 = 0;
              STOPPED_CONTROL_ACK = tmp133();
              closure_4();
              c10 = 3;
              return { value: { status: "unavailable" }, done: true };
            } else if (tmp()) {
              STOPPED_CONTROL_ACK = closure_134_0(closure_134_3[21]).STOPPED_CONTROL_ACK;
              c8 = 0;
              tmp133();
              closure_4();
              c10 = 3;
              return { value: STOPPED_CONTROL_ACK, done: true };
            } else {
              let listener = signal.addEventListener("abort", () => {
                obj = { id: "control-abort-" + sum + "-" + Date.now(), timeoutMs: closure_0(closure_3[16]).CONTROL_END_TIMEOUT_MS };
                sum = sum + 1;
                let c0 = "control-abort";
                let closure_1 = {};
                signal = obj.signal;
                const obj2 = closure_0(closure_3[16]);
                const previewCallTypesResult = obj2.previewCallTypes("control-abort");
                let c4 = previewCallTypesResult;
                const requests = previewCallTypesResult.requests;
                let closure_5 = requests.map((type) => {
                  obj = { type, id: obj.id };
                  const merged = Object.assign(closure_1);
                  return obj;
                });
                const obj3 = closure_0(closure_3[17]);
                const webViewProxy = obj3.getWebViewProxy(closure_1_8);
                const timestamp = Date.now();
                const promise = new Promise((arg0, arg1) => {
                  closure_0 = arg0;
                  closure_1 = arg1;
                  function cleanup() {
                    clearTimeout(acks);
                    if (null != c2) {
                      const _clearInterval = clearInterval;
                      clearInterval(c2);
                    }
                    closure_5.remove();
                    obj = signal;
                    if (signal != null) {
                      const removed = obj.removeEventListener("abort", onStop);
                    }
                  }
                  function onStop() {
                    const tmp = c3;
                    if (!tmp) {
                      const _clearTimeout = clearTimeout;
                      clearTimeout(acks);
                      if (null != c2) {
                        const _clearInterval = clearInterval;
                        clearInterval(c2);
                      }
                      closure_5.remove();
                      obj = signal;
                      if (signal != null) {
                        const removed = obj.removeEventListener("abort", onStop);
                      }
                      const self = this;
                      const self2 = this;
                      const previewFrameCallStopped = new closure_3_0(closure_3_3[16]).PreviewFrameCallStopped(c0);
                      closure_1(previewFrameCallStopped);
                    }
                  }
                  timeoutMs = null;
                  let c3 = false;
                  let tmp = timeoutMs;
                  const acks = setTimeout(() => {
                    clearTimeout(acks);
                    if (null != c2) {
                      const _clearInterval = clearInterval;
                      clearInterval(c2);
                    }
                    closure_5.remove();
                    if (signal != null) {
                      const removed = obj.removeEventListener("abort", onStop);
                    }
                    const previewFrameCallTimeout = new closure_3_0(closure_3_3[16]).PreviewFrameCallTimeout(c0, obj.timeoutMs);
                    closure_1(previewFrameCallTimeout);
                  }, timeoutMs.timeoutMs);
                  closure_5 = cleanup.addOnMessageListener((data) => {
                    try {
                      const _JSON = JSON;
                      const parsed = JSON.parse(data.data);
                      obj = closure_3_0(closure_3_3[16]);
                      const tmp4 = closure_3_0;
                      const tmp5 = closure_3_3;
                      const tmp7 = acks;
                      const tmp8 = obj;
                      if (obj.isResultEnvelope(parsed, acks.acks, obj.id)) {
                        c3 = true;
                        if (null != c2) {
                          const _clearInterval = clearInterval;
                          clearInterval(c2);
                        }
                        c2 = null;
                      } else {
                        const tmp4Result = tmp4(tmp5[16]);
                        if (tmp4Result.isResultEnvelope(parsed, tmp7.results, tmp8.id)) {
                          cleanup();
                          closure_0(parsed);
                        }
                      }
                    } catch (err) {
                    }
                  });
                  obj = c3;
                  if (c3 != null) {
                    const listener = obj.addEventListener("abort", onStop, { once: true });
                  }
                  function post() {
                    for (const item10005 of closure_5) {
                      let injectJavaScript = cleanup.injectJavaScript;
                      let tmp4 = closure_1(signal[18]);
                      let injectJavaScriptResult = injectJavaScript(tmp4(item10005, c0(signal[18]).ANY_ORIGIN));
                      let catchPromise = injectJavaScriptResult.catch(() => {

                      });
                      continue;
                    }
                  }
                  post();
                  if (null != tmp.retryMs) {
                    const _setInterval = setInterval;
                    timeoutMs = setInterval(post, tmp.retryMs);
                  }
                });
                let catchPromise = promise.catch(() => {

                });
              }, { once: true });
              const obj6 = closure_134_0(closure_134_3[22]);
              closure_9 = obj6.beginNativeSurfaceSessionForFrame(closure_8);
              c8 = 3;
              const obj15 = { id, timeoutMs: obj8.controlAnswerTimeoutMs(closure_2), retryMs: closure_134_0(closure_134_3[16]).CONTROL_RETRY_MS, signal };
              const str = "control";
              obj8 = closure_134_0(closure_134_3[16]);
              STOPPED_CONTROL_ACK = closure_134_15(closure_8, "control", closure_2, obj15);
              c9 = 6;
              c10 = 1;
              return { value: STOPPED_CONTROL_ACK, done: false };
            }
          } else if (5 === tmp4) {
            c8 = 2;
            STOPPED_CONTROL_ACK = closure_9.end();
            throw closure_7;
          } else if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            closure_9.end();
            c8 = 0;
            STOPPED_CONTROL_ACK = tmp133();
            closure_4();
            c10 = 3;
            return { value, done: true };
          } else {
            closure_10 = value;
            if (typeof closure_10.ok === "boolean") {
              const _Array = Array;
              STOPPED_CONTROL_ACK = Array.isArray;
              if (STOPPED_CONTROL_ACK(closure_10.results)) {
                let obj18;
                let tmp5 = STOPPED_CONTROL_ACK;
                closure_4 = 0;
                let tmp7 = closure_134_22;
                let tmp8 = closure_0;
                STOPPED_CONTROL_ACK = [];
                closure_4 = HermesBuiltin.arraySpread(STOPPED_CONTROL_ACK, closure_134_22.drain(closure_0), closure_4);
                closure_4 = HermesBuiltin.arraySpread(STOPPED_CONTROL_ACK, closure_9.drain(), closure_4);
                if (0 === STOPPED_CONTROL_ACK.length) {
                  obj18 = closure_10;
                } else {
                  obj18 = { native: STOPPED_CONTROL_ACK };
                  let merged = Object.assign(closure_10);
                }
                STOPPED_CONTROL_ACK = { status: "completed", response: obj18 };
                closure_9.end();
                c8 = 0;
                tmp133();
                closure_4();
                c10 = 3;
                return { value: STOPPED_CONTROL_ACK, done: true };
              }
            }
            closure_9.end();
            c8 = 0;
            STOPPED_CONTROL_ACK = tmp133();
            closure_4();
            c10 = 3;
            return { value: { status: "failed", message: "the preview frame returned a malformed control result" }, done: true };
          }
        } catch (tmp133) {
          closure_7 = tmp133;
          if (0 === c8) {
            c10 = 3;
            throw tmp133;
          } else if (1 === c8) {
            c9 = 1;
          } else if (2 === c8) {
            c9 = 2;
          } else {
            c9 = 5;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
let _asyncToGenerator = _asyncToGenerator_mod;
const isLaunched = FramesConstants.isLaunched;
const LocalNotificationTypes = Constants.LocalNotificationTypes;
const items = [OAuth2Scopes.OAuth2Scopes.BOT, OAuth2Scopes.OAuth2Scopes.APPLICATIONS_COMMANDS];
const ConjureAppInstallSheet = "ConjureAppInstallSheet";
let c17 = 0;
let c18 = 0;
let c21 = 0;
let result = conjurePreviewControlLease.subscribeConjureControlReleased(function(arg0) {
  let c0;
  let closure_6;
  let signal;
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
    const obj2 = { id: "control-end-" + sum + "-" + Date.now(), timeoutMs: require("conjurePreviewCall").CONTROL_END_TIMEOUT_MS, retryMs: require("conjurePreviewCall").CONTROL_RETRY_MS };
    sum = c21 + 1;
    c21 = sum;
    const _Date = Date;
    const _HermesInternal = HermesInternal;
    _require = "control-end";
    let closure_1 = {};
    signal = obj2.signal;
    const obj3 = require("conjurePreviewCall");
    const previewCallTypesResult = obj3.previewCallTypes("control-end");
    let c4 = previewCallTypesResult;
    const requests = previewCallTypesResult.requests;
    let closure_5 = requests.map((type) => {
      obj = { type, id: obj.id };
      const merged = Object.assign(closure_1);
      return obj;
    });
    const obj4 = require("WebView");
    const webViewProxy = obj4.getWebViewProxy(tmp3);
    const _Date2 = Date;
    const timestamp = Date.now();
    const self = this;
    const self2 = this;
    const promise = new Promise((arg0, arg1) => {
      closure_0 = arg0;
      closure_1 = arg1;
      function cleanup() {
        clearTimeout(acks);
        if (null != c2) {
          const _clearInterval = clearInterval;
          clearInterval(c2);
        }
        closure_5.remove();
        obj = signal;
        if (signal != null) {
          const removed = obj.removeEventListener("abort", onStop);
        }
      }
      function onStop() {
        const tmp = c3;
        if (!tmp) {
          const _clearTimeout = clearTimeout;
          clearTimeout(acks);
          if (null != c2) {
            const _clearInterval = clearInterval;
            clearInterval(c2);
          }
          closure_5.remove();
          obj = signal;
          if (signal != null) {
            const removed = obj.removeEventListener("abort", onStop);
          }
          const self = this;
          const self2 = this;
          const previewFrameCallStopped = new closure_3_0(closure_3_3[16]).PreviewFrameCallStopped(c0);
          closure_1(previewFrameCallStopped);
        }
      }
      timeoutMs = null;
      let c3 = false;
      let tmp = timeoutMs;
      const acks = setTimeout(() => {
        clearTimeout(acks);
        if (null != c2) {
          const _clearInterval = clearInterval;
          clearInterval(c2);
        }
        closure_5.remove();
        if (signal != null) {
          const removed = obj.removeEventListener("abort", onStop);
        }
        const previewFrameCallTimeout = new closure_3_0(closure_3_3[16]).PreviewFrameCallTimeout(c0, obj.timeoutMs);
        closure_1(previewFrameCallTimeout);
      }, timeoutMs.timeoutMs);
      closure_5 = cleanup.addOnMessageListener((data) => {
        try {
          const _JSON = JSON;
          const parsed = JSON.parse(data.data);
          obj = closure_3_0(closure_3_3[16]);
          const tmp4 = closure_3_0;
          const tmp5 = closure_3_3;
          const tmp7 = acks;
          const tmp8 = obj;
          if (obj.isResultEnvelope(parsed, acks.acks, obj.id)) {
            c3 = true;
            if (null != c2) {
              const _clearInterval = clearInterval;
              clearInterval(c2);
            }
            c2 = null;
          } else {
            const tmp4Result = tmp4(tmp5[16]);
            if (tmp4Result.isResultEnvelope(parsed, tmp7.results, tmp8.id)) {
              cleanup();
              closure_0(parsed);
            }
          }
        } catch (err) {
        }
      });
      obj = c3;
      if (c3 != null) {
        const listener = obj.addEventListener("abort", onStop, { once: true });
      }
      function post() {
        for (const item10005 of closure_5) {
          let injectJavaScript = cleanup.injectJavaScript;
          let tmp4 = closure_1(signal[18]);
          let injectJavaScriptResult = injectJavaScript(tmp4(item10005, c0(signal[18]).ANY_ORIGIN));
          let catchPromise = injectJavaScriptResult.catch(() => {

          });
          continue;
        }
      }
      post();
      if (null != tmp.retryMs) {
        const _setInterval = setInterval;
        timeoutMs = setInterval(post, tmp.retryMs);
      }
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
  abortPreviewControl(projectId, id) {
    obj = conjurePreviewControlRequests;
    const result = obj.stopConjureControlRequest(id);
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
  let closure_6;
  let signal;
  const sum = c17 + 1;
  c17 = sum;
  const obj2 = { id: "visibility-" + sum, timeoutMs: 15000, retryMs: require("conjurePreviewCall").CONTROL_RETRY_MS };
  _require = "set-visibility";
  signal = obj2.signal;
  const obj3 = require("conjurePreviewCall");
  const previewCallTypesResult = obj3.previewCallTypes("set-visibility");
  let c4 = previewCallTypesResult;
  const requests = previewCallTypesResult.requests;
  let closure_5 = requests.map((type) => {
    obj = { type, id: obj.id };
    const merged = Object.assign(closure_1);
    return obj;
  });
  const obj4 = require("WebView");
  const webViewProxy = obj4.getWebViewProxy(iframeId);
  const timestamp = Date.now();
  const promise = new Promise((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    function cleanup() {
      clearTimeout(acks);
      if (null != c2) {
        const _clearInterval = clearInterval;
        clearInterval(c2);
      }
      closure_5.remove();
      obj = signal;
      if (signal != null) {
        const removed = obj.removeEventListener("abort", onStop);
      }
    }
    function onStop() {
      const tmp = c3;
      if (!tmp) {
        const _clearTimeout = clearTimeout;
        clearTimeout(acks);
        if (null != c2) {
          const _clearInterval = clearInterval;
          clearInterval(c2);
        }
        closure_5.remove();
        obj = signal;
        if (signal != null) {
          const removed = obj.removeEventListener("abort", onStop);
        }
        const self = this;
        const self2 = this;
        const previewFrameCallStopped = new closure_3_0(closure_3_3[16]).PreviewFrameCallStopped(c0);
        closure_1(previewFrameCallStopped);
      }
    }
    timeoutMs = null;
    let c3 = false;
    let tmp = timeoutMs;
    const acks = setTimeout(() => {
      clearTimeout(acks);
      if (null != c2) {
        const _clearInterval = clearInterval;
        clearInterval(c2);
      }
      closure_5.remove();
      if (signal != null) {
        const removed = obj.removeEventListener("abort", onStop);
      }
      const previewFrameCallTimeout = new closure_3_0(closure_3_3[16]).PreviewFrameCallTimeout(c0, obj.timeoutMs);
      closure_1(previewFrameCallTimeout);
    }, timeoutMs.timeoutMs);
    closure_5 = cleanup.addOnMessageListener((data) => {
      try {
        const _JSON = JSON;
        const parsed = JSON.parse(data.data);
        obj = closure_3_0(closure_3_3[16]);
        const tmp4 = closure_3_0;
        const tmp5 = closure_3_3;
        const tmp7 = acks;
        const tmp8 = obj;
        if (obj.isResultEnvelope(parsed, acks.acks, obj.id)) {
          c3 = true;
          if (null != c2) {
            const _clearInterval = clearInterval;
            clearInterval(c2);
          }
          c2 = null;
        } else {
          const tmp4Result = tmp4(tmp5[16]);
          if (tmp4Result.isResultEnvelope(parsed, tmp7.results, tmp8.id)) {
            cleanup();
            closure_0(parsed);
          }
        }
      } catch (err) {
      }
    });
    obj = c3;
    if (c3 != null) {
      const listener = obj.addEventListener("abort", onStop, { once: true });
    }
    function post() {
      for (const item10005 of closure_5) {
        let injectJavaScript = cleanup.injectJavaScript;
        let tmp4 = closure_1(signal[18]);
        let injectJavaScriptResult = injectJavaScript(tmp4(item10005, c0(signal[18]).ANY_ORIGIN));
        let catchPromise = injectJavaScriptResult.catch(() => {

        });
        continue;
      }
    }
    post();
    if (null != tmp.retryMs) {
      const _setInterval = setInterval;
      timeoutMs = setInterval(post, tmp.retryMs);
    }
  });
  promise.catch(() => {

  });
}
export function inspectConjurePreviewPoint() {
  return obj(...arguments);
}
