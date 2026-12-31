// Module ID: 11391
// Function ID: 11392
// Name: conjurePendingNativeCreate
// Dependencies: [5, 19, 1392, 11392, 8052, 572, 11393, 11394, 11395, 11397, 6117, 11024, 2]
// Exports: abandonPendingNativeCreate, clearRestoredNativeHomeDraft, isPendingNativeCreateId, isResolvedPendingNativeCreate, peekRestoredNativeHomeDraft, queuePendingNativeCreateFollowUp, startPendingNativeCreate, subscribePendingNativeCreates, usePendingNativeCreate

// Module 11391 (conjurePendingNativeCreate)
import createNonce from "createNonce" /* 11024 */;
import ConjureHomeTypes from "ConjureHomeTypes" /* 11393 */;
import ConjureChatActionCreators from "ConjureChatActionCreators" /* 11394 */;
import createConjureProjectFromPromptDefault from "createConjureProjectFromPrompt" /* 11397 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureComposerDraftStore from "ConjureComposerDraftStore" /* 11392 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8052 */;
import Dispatcher from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

let c7, c8, closure_14;

let metroImportAll;
let metroImportDefault;
const f103663 = () => {
  set.delete(callback);
};
function notify() {
  for (const item10005 of set) {
    let item10005Result = item10005();
    continue;
  }
}
function subscribe(arg0) {
  let closure_0 = arg0;
  set.add(arg0);
  return f103663;
}
function restoreHomeDraft(draftPrompt) {
  const str = ConjureComposerDraftStore.getDraft(ConjureHomeTypes.CONJURE_HOME_DRAFT_KEY);
  if ("" === str.trim()) {
    const tmpResult = ConjureChatActionCreators;
    tmpResult.setComposerDraft(ConjureHomeTypes.CONJURE_HOME_DRAFT_KEY, draftPrompt.draftPrompt);
    obj = { prompt: null, files: null, onlyIfEmpty: true };
    ({ draftPrompt: obj2.prompt, files: obj2.files } = draftPrompt);
    c13 = obj;
  }
}
function dropPendingEntry(projectId, cleanupTimer) {
  if (null != cleanupTimer.cleanupTimer) {
    const _clearTimeout = clearTimeout;
    clearTimeout(cleanupTimer.cleanupTimer);
  }
  map.delete(projectId);
  obj = Dispatcher;
  const obj2 = { type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId };
  obj.dispatch(obj2);
}
let obj = function _uploadPickedFiles() {
  obj = _asyncToGenerator(async (arg0, arg1) => {
    let c3;
    let c4;
    let closure_0;
    let closure_2;
    let closure_1 = arg1;
    await Promise.all(closure_1.map((item) => {
      obj = closure_2_0(closure_2_2[8]);
      return obj.uploadConjurePickedFile(closure_1_0, item);
    }));
    return arg1.map(function(errorText) {
      if ("errorText" in errorText) {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error = new Error(errorText.errorText);
        throw error;
      } else {
        return errorText;
      }
    });
  });
  return obj(...arguments);
};
function runCreate() {
  return obj(...arguments);
}
obj = function _runCreate() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let _prompt;
    let closure_1;
    let closure_4;
    let fn;
    let guildId;
    let modelSettings;
    let nonce;
    let startedAt;
    let closure_0 = arg0;
    if (c8 === 2) {
      c8 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      while (true) {
        let projectId;
        let draft;
        let followUps;
        let error;
        let pendingId;
        let c6;
        c8 = 2;
        let tmp5 = c7;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            let obj4 = { value, done: true };
            return obj4;
          } else {
            projectId = undefined;
            draft = undefined;
            followUps = undefined;
            error = undefined;
            let snapshot = closure_0.snapshot;
            pendingId = snapshot.pendingId;
            let files = closure_0.files;
            c6 = 1;
            ({ guildId, prompt: _prompt, startedAt } = snapshot);
            ({ modelSettings, nonce } = closure_0);
            let obj5 = { guildId, modelSettings, prompt: _prompt, startedAt, optimisticNonce: nonce, upload: fn };
            fn = undefined;
            let tmp109 = createConjureProjectFromPromptDefault;
            if (files.length > 0) {
              fn = (arg0) => {
                function uploadPickedFiles() {
                  return closure_1_19(...arguments);
                }
                return uploadPickedFiles(arg0, closure_1_2);
              };
            }
            c7 = 2;
            c8 = 1;
            let obj6 = { value: tmp109(obj5), done: false };
            return obj6;
          }
        } else {
          if (1 === tmp5) {
            c6 = 0;
            let closure_8 = UserStore;
            if (closure_132_14 !== closure_0.logoutsAtStart) {
              c8 = 3;
              return { value: "JSON", done: null };
            } else {
              let obj12 = closure_132_0(closure_132_2[9]);
              error = obj12.describeConjurePromptCreateFailure(closure_8);
              if (closure_0.abandoned) {
                let tmp73 = closure_132_17(closure_0, true);
                let tmp77 = closure_132_18(pendingId, closure_0);
                let obj7 = closure_132_1(closure_132_2[10]);
                let obj8 = { text: error, variant: "critical" };
                let openResult = obj7.open("CONJURE_HOME_CREATE_FAILED", obj8);
                let tmp83 = closure_132_15();
                c8 = 3;
                return { value: "JSON", done: null };
              } else {
                let obj9 = { status: "failed", error };
                let merged = Object.assign(closure_0.snapshot);
                closure_0.snapshot = obj9;
                let tmp70 = closure_132_15();
              }
            }
          } else if (2 === tmp5) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              c8 = 3;
              let obj10 = { value, done: true };
              return obj10;
            } else {
              projectId = value;
              if (closure_132_14 !== closure_0.logoutsAtStart) {
                c6 = 0;
                c8 = 3;
                return { value: "JSON", done: null };
              } else {
                draft = closure_132_6.getDraft(pendingId);
                if ("" !== draft) {
                  obj = closure_132_0(closure_132_2[7]);
                  let setComposerDraftResult = obj.setComposerDraft(projectId, draft);
                  let obj2 = closure_132_0(closure_132_2[7]);
                  let setComposerDraftResult1 = obj2.setComposerDraft(pendingId, "");
                }
                let result = closure_132_11.set(pendingId, projectId);
                followUps = closure_0.followUps;
                closure_0.followUps = [];
                let closure_2 = followUps;
                projectId = followUps[Symbol.iterator]();
                while (projectId !== undefined) {
                  c6 = tmp32;
                  let tmp36 = projectId;
                  let content = c6.content;
                  let attachments = c6.attachments;
                  let tmp40;
                  let tmp35 = closure_132_8;
                  if (null != c6.inReplyTo) {
                    let obj11 = { inReplyTo: c6.inReplyTo };
                    tmp40 = obj11;
                  }
                  let tmp35Result = tmp35(tmp36, content, attachments, tmp40);
                  c6 = 1;
                  continue;
                }
                let obj13 = { status: "created", projectId, error: null };
                let merged1 = Object.assign(closure_0.snapshot);
                closure_0.snapshot = obj13;
                let tmp56 = closure_132_15();
                let _setTimeout = setTimeout;
                closure_0.cleanupTimer = setTimeout(() => {
                  set.delete(projectId);
                  set2.delete(projectId);
                  obj = projectId(closure_2[5]);
                  const obj2 = { type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId };
                  obj.dispatch(obj2);
                }, 60000);
                c6 = 0;
              }
            }
          } else {
            c6 = 1;
            projectId.return();
            throw UserStore;
          }
          c8 = 3;
          return { value: "JSON", done: null };
        }
      }
    }
  });
  return obj(...arguments);
};
({ optimisticMessageId: metroImportDefault, sendUserMessage: metroImportAll } = ConjureConnectionStore);
let c9 = "pending:";
const map = new Map();
const map1 = new Map();
const set = new Set();
let c13 = null;
const logoutsAtStart = 0;
const subscription = Dispatcher.subscribe("LOGOUT", () => {
  closure_14 = closure_14 + 1;
  c13 = null;
  const values = map.values();
  const iter = values[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    if (null != nextResult.cleanupTimer) {
      let _clearTimeout = clearTimeout;
      let clearTimeoutResult = clearTimeout(tmp3.cleanupTimer);
    }
    continue;
  }
  map.clear();
  map1.clear();
  notify();
});
let result = size.fileFinishedImporting("modules/conjure/create/native/conjurePendingNativeCreate.tsx");

export function isPendingNativeCreateId(projectId) {
  return projectId.startsWith(c9);
}
export function isResolvedPendingNativeCreate(first4, projectId) {
  return map1.get(first4) === projectId;
}
export function startPendingNativeCreate(arg0) {
  let _prompt;
  let date;
  let draftPrompt;
  let files;
  let guildId;
  let id;
  let modelSettings;
  ({ prompt: _prompt, draftPrompt } = arg0);
  let obj2;
  ({ guildId, modelSettings, files } = arg0);
  const tmp = dependencyMap;
  obj = obj2(11024);
  const nonce = obj.createNonce();
  const combined = "" + c9 + nonce;
  const timestamp = Date.now();
  const trimmed = _prompt.trim();
  let trimmed1 = trimmed;
  if (null != draftPrompt) {
    trimmed1 = draftPrompt.trim();
  }
  c13 = null;
  obj2 = {
    snapshot: {
      pendingId: combined,
      guildId,
      prompt: trimmed,
      startedAt: timestamp,
      status: "creating",
      projectId: null,
      error: null,
      retry() {
        if ("failed" === obj2.snapshot.status) {
          obj = { status: "creating", error: null };
          const merged = Object.assign(tmp.snapshot);
          obj2.snapshot = obj;
          notify();
          runCreate(obj2);
        }
      }
    },
    draftPrompt: trimmed1,
    modelSettings,
    files,
    nonce,
    followUps: [],
    abandoned: false,
    logoutsAtStart,
    cleanupTimer: null
  };
  const result = map.set(combined, obj2);
  const tmp8 = Dispatcher;
  const dispatch = tmp8.dispatch;
  const obj3 = { type: "CONJURE_CHAT_MESSAGE_APPEND", projectId: combined, content: trimmed, id: closure_7(nonce), userId: id, timestamp: date.toISOString() };
  const currentUser = UserStore.getCurrentUser();
  id = undefined;
  if (currentUser != null) {
    id = currentUser.id;
  }
  date = new Date(timestamp);
  dispatch(obj3);
  runCreate(obj2);
  return combined;
}
export function queuePendingNativeCreateFollowUp(projectId, content, attachments, inReplyTo) {
  let date;
  let id;
  let obj5;
  const value = map.get(projectId);
  let tmp2 = null != value;
  if (tmp2) {
    let flag;
    if (null != value.snapshot.projectId) {
      projectId = value.snapshot.projectId;
      let tmp11;
      const tmp10 = metroImportAll;
      if (null != inReplyTo) {
        tmp11 = { inReplyTo };
        obj = { inReplyTo };
      }
      flag = tmp10(projectId, content, attachments, tmp11);
    } else {
      const followUps = value.followUps;
      const obj2 = { content, attachments, inReplyTo };
      followUps.push(obj2);
      const obj3 = { type: "CONJURE_CHAT_MESSAGE_APPEND", projectId, content: content.trim(), id: metroImportDefault(obj5.createNonce()), userId: id, timestamp: date.toISOString(), inReplyTo };
      const dispatch = Dispatcher.dispatch;
      Dispatcher;
      obj5 = createNonce;
      const currentUser = UserStore.getCurrentUser();
      id = undefined;
      if (currentUser != null) {
        id = currentUser.id;
      }
      const _Date = Date;
      const self = this;
      const self2 = this;
      date = new Date();
      dispatch(obj3);
      flag = true;
    }
    tmp2 = flag;
  }
  return tmp2;
}
export function abandonPendingNativeCreate(projectId) {
  const value = map.get(projectId);
  let tmp2 = null != value;
  obj = map;
  if (tmp2) {
    tmp2 = logoutsAtStart === value.logoutsAtStart;
  }
  if (tmp2) {
    if ("failed" === value.snapshot.status) {
      if (!false) {
        const obj2 = ConjureChatActionCreators;
        obj2.setComposerDraft(ConjureHomeTypes.CONJURE_HOME_DRAFT_KEY, value.draftPrompt);
        const obj5 = { prompt: null, files: null, onlyIfEmpty: false };
        ({ draftPrompt: obj3.prompt, files: obj3.files } = value);
        c13 = obj5;
      }
      if (null != value.cleanupTimer) {
        const _clearTimeout = clearTimeout;
        clearTimeout(value.cleanupTimer);
      }
      obj.delete(projectId);
      const obj7 = { type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId };
      const obj4 = Dispatcher;
      obj4.dispatch(obj7);
      notify();
    } else if ("creating" === value.snapshot.status) {
      value.abandoned = true;
    }
  }
}
export function peekRestoredNativeHomeDraft() {
  return c13;
}
export function clearRestoredNativeHomeDraft(result) {
  if (c13 === result) {
    c13 = null;
  }
}
export function subscribePendingNativeCreates(callback) {
  let closure_0 = callback;
  set.add(callback);
  return f103663;
}
export function usePendingNativeCreate(projectId) {
  let closure_0 = projectId;
  return react.useSyncExternalStore(subscribe, () => {
    const value = map.get(projectId);
    let snapshot;
    if (value != null) {
      snapshot = value.snapshot;
    }
    if (snapshot == null) {
      snapshot = null;
    }
    return snapshot;
  }, () => null);
}
