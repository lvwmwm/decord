// Module ID: 19629
// Function ID: 19630
// Name: conjureSetupAsk
// Dependencies: [5, 19, 8052, 19630, 11165, 7979, 19628, 504, 11170, 572, 8070, 1114, 4499, 2]
// Exports: useConjureSetupAskBar

// Module 19629 (conjureSetupAsk)
import conjureChatTurns from "conjureChatTurns" /* 7979 */;
import conjureSettingsRequest from "conjureSettingsRequest" /* 11165 */;
import conjureSettingsAsks from "conjureSettingsAsks" /* 19630 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import ConjureSettingsStore from "ConjureSettingsStore" /* 8052 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c3, c4;

function conjureSetupAskState(ask, settings) {
  let askId;
  let num;
  let num2;
  let request;
  let request2;
  let saved;
  let status;
  let superseded;
  let tmp5Result;
  if ("keys" === ask.kind) {
    ({ request, status } = ask);
    let secrets;
    const _Set = Set;
    if (settings != null) {
      secrets = settings.secrets;
    }
    if (secrets == null) {
      secrets = [];
    }
    const found = secrets.filter((set) => set.set);
    const self = this;
    const self2 = this;
    const _Set1 = new _Set(found.map((name) => name.name));
    const fields = request.fields;
    let str5 = "saved";
    const length = fields.filter((name) => !_Set1.has(name.name)).length;
    if ("received" !== status) {
      str5 = status;
    }
    const obj2 = { status: str5, presentation: "button", needed: num2, form: obj3 };
    num2 = 0;
    if ("open" === status) {
      num2 = length;
    }
    return obj2;
  } else {
    ({ request: request2, saved } = ask);
    ({ askId, superseded } = ask);
    conjureSettingsAsks;
    let str3 = "canceled";
    if (!ask.canceled) {
      let str = "saved";
      if (!tmp8) {
        let str2 = "open";
        if (superseded) {
          str2 = "superseded";
        }
        str = str2;
      }
      str3 = str;
    }
    const obj = { status: str3, presentation: tmp5Result.conjureSettingsRequestPresentation(request2, settings), needed: num, form: obj4 };
    num = 0;
    tmp5Result = conjureSettingsRequest;
    if ("open" === str3) {
      const tmp5Result2 = conjureSettingsRequest;
      num = tmp5Result2.conjureSettingsRequestNeeded(request2, settings, saved);
    }
    return obj;
  }
}
function newestOpenSetupAsk(message, stateFromStores, savedSettingsRequests) {
  let result2;
  let str;
  let tmp16;
  let tmp16Result10;
  let tmp16Result7;
  let tmp3;
  let tmp7;
  let tmp = savedSettingsRequests;
  if (savedSettingsRequests === undefined) {
    tmp = set;
  }
  let diff = message.length - 1;
  if (0 <= diff) {
    while (true) {
      tmp3 = message[diff];
      if (null != tmp3) {
        if ("assistant" === tmp3.role) {
          tmp16 = require;
          let obj11 = conjureChatTurns;
          let secretRequest;
          if (obj11.turnSettled(tmp3)) {
            secretRequest = tmp3.secretRequest;
          }
          if (null != secretRequest) {
            if (secretRequest.fields.length > 0) {
              let obj = { kind: "keys", request: secretRequest, status: str };
              let tmp16Result = tmp16(19628);
              let secrets;
              let secretRequestStatuses = tmp16Result.secretRequestStatuses;
              if (stateFromStores != null) {
                secrets = stateFromStores.secrets;
              }
              let result = secretRequestStatuses(message, secrets);
              str = result.get(tmp3.render_id);
              if (str == null) {
                str = "open";
              }
              tmp7 = obj;
              if (null != tmp7) {
                break;
              }
            }
          }
          let tmp16Result6 = tmp16(19630);
          let result1 = tmp16Result6.messageSettingsRequest(tmp3);
          tmp7 = null;
          if (null != result1) {
            let obj3 = { kind: "settings", request: result1, askId: null, canceled: null, saved: tmp16Result7.conjureSettingsRequestSaved(tmp3.id, message, tmp), superseded: result2.has(tmp3.id) };
            ({ id: obj2.askId, setupRequestCanceled: obj2.canceled } = tmp3);
            tmp16Result7 = tmp16(19630);
            let tmp16Result8 = tmp16(19630);
            result2 = tmp16Result8.supersededSettingsRequests(message);
            tmp7 = obj3;
          }
        }
      }
      diff = diff - 1;
    }
    if (null != tmp3.turn_id) {
      if (null == tmp3.settled_at) {
        const tmp16Result9 = tmp16(7979);
        const tmp10 = message[tmp16Result9.findTurnSegment(tmp16Result9, message, tmp3.turn_id)];
        let finished;
        if (tmp10 != null) {
          finished = tmp10.finished;
        }
        if (!finished) {
          return null;
        }
      }
    }
    const needed = conjureSetupAskState(tmp7, stateFromStores).needed;
    let tmp15 = null;
    conjureSetupAskState(tmp7, stateFromStores);
    if (needed > 0) {
      const obj4 = { id: tmp16Result10.setupRequestId(tmp3), needed, form: tmp14 };
      tmp15 = obj4;
      tmp16Result10 = tmp16(7979);
    }
    return tmp15;
  }
  return null;
}
const set = new Set();
let result = size.fileFinishedImporting("modules/conjure/setup_asks/conjureSetupAsk.tsx");

export { conjureSetupAskState };
export { newestOpenSetupAsk };
export function useConjureSetupAskBar(projectId, memo) {
  let id;
  let items3;
  let stateFromStores;
  _require = projectId;
  let closure_1 = memo;
  let obj = require("get initialized");
  const items = [ConjureSettingsStore];
  const items1 = [projectId];
  stateFromStores = obj.useStateFromStores(items, () => ConjureSettingsStore.getSettings(projectId), items1);
  let obj2 = require("conjureSettingsAsks");
  const savedSettingsRequests = obj2.useSavedSettingsRequests();
  let obj3 = id;
  const items2 = [memo, stateFromStores, savedSettingsRequests];
  memo = id.useMemo(() => newestOpenSetupAsk(memo, stateFromStores, savedSettingsRequests), items2);
  id = undefined;
  if (memo != null) {
    id = memo.id;
  }
  let obj4 = {
    ask: memo,
    dismiss: obj3.useCallback(savedSettingsRequests(function*(arg0, value) {
      let c2;
      let closure_0;
      let closure_1;
      let intl;
      let intl2;
      let obj5;
      let obj6;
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
          return { value: "JSON", done: null };
        }
      } else {
        try {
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
              projectId = undefined;
              if (null != id) {
                stateFromStores = 1;
                const obj4 = { method: "POST", query: obj5 };
                obj5 = { id };
                c3 = 2;
                c4 = 1;
                const obj7 = { value: obj6.fetchConjureWorker(projectId, "/agent/cancel-setup-request", obj4), done: false };
                obj6 = projectId(stateFromStores[8]);
                return obj7;
              }
            }
          } else if (1 === c3) {
            stateFromStores = 0;
            const obj8 = { text: intl2.string(tmp(stateFromStores[12]).FFdCVj), variant: "critical" };
            const showToast2 = tmp(stateFromStores[10]).showToast;
            const tmp26 = tmp(stateFromStores[10]);
            intl2 = projectId(stateFromStores[11]).intl;
            showToast2(obj8);
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            stateFromStores = 0;
            c4 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } else {
            projectId = value;
            if (projectId.ok) {
              const obj10 = { type: "CONJURE_CHAT_SETUP_REQUEST_CANCELED", projectId: closure_129_0, id: closure_129_4 };
              const obj = tmp(stateFromStores[9]);
              obj.dispatch(obj10);
              const obj11 = { text: intl.string(tmp(stateFromStores[12])["XXvWV+"]), variant: "success" };
              const showToast = tmp(stateFromStores[10]).showToast;
              const tmp17 = tmp(stateFromStores[10]);
              intl = projectId(stateFromStores[11]).intl;
              showToast(obj11);
              stateFromStores = 0;
            } else {
              const _Error = Error;
              const _HermesInternal = HermesInternal;
              const self = this;
              const self2 = this;
              const error = new Error("Cancel setup request failed (" + projectId.status + ")");
              throw error;
            }
          }
          c4 = 3;
          return { value: "JSON", done: null };
        } catch (tmp36) {
          if (0 === stateFromStores) {
            c4 = 3;
            throw tmp36;
          } else {
            c3 = 1;
          }
        }
      }
    }), items3)
  };
  items3 = [id, projectId];
  return obj4;
}
