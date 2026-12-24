// Module ID: 19635
// Function ID: 19636
// Name: conjureAttachmentDrafts
// Dependencies: [109, 5995, 8038, 11186, 1114, 4499, 11145, 572, 2]
// Exports: addConjureAttachmentDrafts, clearConjureAttachmentDrafts, conjureAttachmentTooLargeText, removeConjureAttachmentDraft, sendConjureCardReply, uploadConjureAttachment, useConjureAttachmentDraftList

// Module 19635 (conjureAttachmentDrafts)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ZustandStore from "ZustandStore" /* 5995 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8038 */;
import ConjureAttachmentTypes from "ConjureAttachmentTypes" /* 11145 */;
import conjureAttachmentRequests from "conjureAttachmentRequests" /* 11186 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import Dispatcher_mod from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_8;

const f121392 = () => {

};
function _toPropertyKey(obj) {
  let StringResult = obj;
  if (typeof obj === "object") {
    StringResult = obj;
    if (StringResult) {
      const _Symbol = Symbol;
      if (undefined !== obj[Symbol.toPrimitive]) {
        const callResult = obj[Symbol.toPrimitive].call(obj, "string");
        StringResult = callResult;
        if (typeof callResult === "object") {
          const _TypeError = TypeError;
          const self = this;
          const self2 = this;
          const typeError = new TypeError("@@toPrimitive must return a primitive value.");
          throw typeError;
        }
      } else {
        const _String = String;
        StringResult = String(obj);
      }
    }
  }
  let text = StringResult;
  if (typeof StringResult !== "symbol") {
    text = `${tmp}`;
  }
  return text;
}
function getConjureAttachmentDrafts(substr, chat) {
  const tmp = zustandStore.getState().draftsByProject[substr];
  let tmp2;
  if (tmp != null) {
    tmp2 = tmp[chat];
  }
  if (tmp2 == null) {
    tmp2 = closure_7;
  }
  return tmp2;
}
function setDrafts(substr, chat, items) {
  let obj2;
  const draftsByProject = zustandStore.getState().draftsByProject;
  const obj = { draftsByProject: obj2 };
  obj2 = {};
  const setState = zustandStore.setState;
  const merged = Object.assign(draftsByProject);
  const obj3 = {};
  const merged1 = Object.assign(draftsByProject[substr]);
  obj3[chat] = items;
  obj2[substr] = obj3;
  setState(obj);
}
function discardDraft(projectId, item10010) {
  if (null != item10010.previewUrl) {
    const _URL = URL;
    URL.revokeObjectURL(item10010.previewUrl);
  }
  if (null != item10010.ref) {
    const id = item10010.ref.id;
    const obj = conjureAttachmentRequests;
    const result = obj.deleteStagedAttachment(projectId, id);
    result.catch(f121392);
  }
}
function discardProject(projectId, deleteFromWorker) {
  deleteFromWorker = deleteFromWorker.deleteFromWorker;
  const draftsByProject = zustandStore.getState().draftsByProject;
  if (null != draftsByProject[projectId]) {
    const _Object = Object;
    const values = Object.values(tmp);
    const iter = values[Symbol.iterator]();
    let nextResult = iter.next();
    while (iter !== undefined) {
      if (nextResult == null) {
        nextResult = closure_7;
      }
      for (const item10017 of nextResult) {
        let tmp7 = item10017;
        if (deleteFromWorker) {
          let tmp13 = discardDraft(projectId, tmp7);
        } else if (null != tmp7.previewUrl) {
          let _URL = URL;
          let revokeObjectURLResult = URL.revokeObjectURL(tmp7.previewUrl);
        }
        continue;
      }
      continue;
    }
    const items = [projectId];
    const obj = { draftsByProject: _objectWithoutProperties(draftsByProject, items.map(_toPropertyKey)) };
    zustandStore.setState(obj);
  }
}
function takeConjureAttachmentRefs(projectId, chat) {
  const arr = getConjureAttachmentDrafts(projectId, chat);
  if (0 === arr.length) {
    return [];
  } else {
    const iter = arr[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      if (null != nextResult.previewUrl) {
        let _URL = URL;
        let revokeObjectURLResult = URL.revokeObjectURL(tmp7.previewUrl);
      }
      continue;
    }
    setDrafts(projectId, chat, closure_7);
    return arr.flatMap((ref) => {
      let items1;
      if (null != ref.ref) {
        const items = [ref.ref];
        items1 = items;
      } else {
        items1 = [];
      }
      return items1;
    });
  }
}
let closure_3 = ["converted"];
const createZustandStore = ZustandStore.createZustandStore;
const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let closure_7 = [];
let c8 = 1;
const zustandStore = createZustandStore(() => ({ draftsByProject: {} }));
let Dispatcher = Dispatcher_mod;
const subscription = Dispatcher.subscribe("LOGOUT", () => {
  const keys = Object.keys(zustandStore.getState().draftsByProject);
  const tmp2 = keys[Symbol.iterator]();
  while (tmp2 !== undefined) {
    let tmp5 = discardProject(tmp3, { deleteFromWorker: true });
    continue;
  }
});
Dispatcher = Dispatcher_mod;
const subscription1 = Dispatcher.subscribe("CONJURE_PROJECT_DELETE_SUCCESS", (projectId) => {
  discardProject(projectId.projectId, { deleteFromWorker: false });
});
let result = size.fileFinishedImporting("modules/conjure/chat/conjureAttachmentDrafts.tsx");

export const ConjureAttachmentDraftStore = zustandStore;
export { getConjureAttachmentDrafts };
export function conjureAttachmentTooLargeText(contentType) {
  let formatConjureAttachmentLimit;
  let obj2;
  const intl = intl2.intl;
  const formatToPlainString = intl.formatToPlainString;
  const obj = { size: formatConjureAttachmentLimit(obj2.conjureAttachmentLimit(contentType)) };
  const JZ59Bo = _modDef4499.JZ59Bo;
  formatConjureAttachmentLimit = ConjureAttachmentTypes.formatConjureAttachmentLimit;
  ConjureAttachmentTypes;
  obj2 = ConjureAttachmentTypes;
  return formatToPlainString(JZ59Bo, obj);
}
export function uploadConjureAttachment(arg0, size, name, contentType) {
  let JZ59Bo;
  let catchPromise;
  let formatConjureAttachmentLimit;
  let formatToPlainString;
  let obj3;
  let tmpResult4;
  _require = contentType;
  const tmp = _require;
  let obj = require("ConjureAttachmentTypes");
  if (obj.isConjureAttachmentWithinLimit(size.size, contentType)) {
    const tmpResult = tmp(11186);
    const result = tmpResult.uploadAttachmentBytes(arg0, size, name, contentType);
    catchPromise = result.catch((error) => {
      let JZ59Bo;
      let formatConjureAttachmentLimit;
      let formatToPlainString;
      let obj2;
      let tmpResult2;
      if (error instanceof conjureAttachmentRequests.ConjureAttachmentTooLargeError) {
        const obj = { errorText: formatToPlainString(JZ59Bo, obj2) };
        const intl = tmp(1114).intl;
        formatToPlainString = intl.formatToPlainString;
        obj2 = { size: formatConjureAttachmentLimit(tmpResult2.conjureAttachmentLimit(contentType)) };
        JZ59Bo = _modDef4499.JZ59Bo;
        formatConjureAttachmentLimit = ConjureAttachmentTypes.formatConjureAttachmentLimit;
        ConjureAttachmentTypes;
        tmpResult2 = ConjureAttachmentTypes;
        return obj;
      } else {
        throw error;
      }
    });
  } else {
    let obj2 = { errorText: formatToPlainString(JZ59Bo, obj3) };
    let intl = tmp(1114).intl;
    formatToPlainString = intl.formatToPlainString;
    obj3 = { size: formatConjureAttachmentLimit(tmpResult4.conjureAttachmentLimit(contentType)) };
    JZ59Bo = _modDef4499.JZ59Bo;
    formatConjureAttachmentLimit = tmp(11145).formatConjureAttachmentLimit;
    tmp(11145);
    tmpResult4 = tmp(11145);
    catchPromise = resolve(obj2);
  }
  return catchPromise;
}
export function useConjureAttachmentDraftList(projectId, chat) {
  let closure_0 = projectId;
  let closure_1 = chat;
  return zustandStore.useState((arg0) => {
    let tmp2;
    if (arg0.draftsByProject[projectId] != null) {
      tmp2 = tmp[chat];
    }
    if (tmp2 == null) {
      tmp2 = closure_7;
    }
    return tmp2;
  });
}
export function addConjureAttachmentDrafts(substr, chat, mapped) {
  let state;
  let closure_0 = substr;
  let closure_1 = chat;
  if (0 !== mapped.length) {
    mapped = mapped.map((upload) => {
      let obj2;
      const obj = { draft: obj2, upload };
      upload = upload.upload;
      obj2 = { localId: +closure_8 };
      const merged = Object.assign(upload.draft);
      closure_8 = tmp2 + 1;
      return obj;
    });
    let tmp4 = setDrafts;
    const tmp5 = getConjureAttachmentDrafts;
    const items = [];
    let tmp6 = items;
    const arraySpreadResult = HermesBuiltin.arraySpread(items, getConjureAttachmentDrafts(substr, chat), 0);
    HermesBuiltin.arraySpread(items, mapped.map((draft) => draft.draft), arraySpreadResult);
    setDrafts(substr, chat, items);
    let tmp2 = mapped;
    for (const item10006 of mapped) {
      let upload = item10006.upload;
      let tmp11Result = tmp11(item10006.draft);
      continue;
    }
  }
}
export function removeConjureAttachmentDraft(projectId, chat, arg2) {
  let obj4;
  let closure_0 = arg2;
  const tmp = zustandStore.getState().draftsByProject[projectId];
  let tmp2;
  if (tmp != null) {
    tmp2 = tmp[chat];
  }
  if (tmp2 == null) {
    tmp2 = closure_7;
  }
  const found = tmp2.find((localId) => localId.localId === closure_0);
  if (null != found) {
    if (null != found.previewUrl) {
      const _URL = URL;
      URL.revokeObjectURL(found.previewUrl);
    }
    if (null != found.ref) {
      const id = found.ref.id;
      const obj2 = conjureAttachmentRequests;
      const result = obj2.deleteStagedAttachment(projectId, id);
      result.catch(f121392);
    }
    const found1 = tmp2.filter((localId) => localId.localId !== closure_0);
    const draftsByProject = obj.getState().draftsByProject;
    const obj3 = { draftsByProject: obj4 };
    obj4 = {};
    const setState = obj.setState;
    const merged = Object.assign(draftsByProject);
    const obj5 = {};
    const merged1 = Object.assign(draftsByProject[projectId]);
    obj5[chat] = found1;
    obj4[projectId] = obj5;
    setState(obj3);
  }
}
export function clearConjureAttachmentDrafts(substr, chat) {
  const arr = getConjureAttachmentDrafts(substr, chat);
  if (0 !== arr.length) {
    for (const item10010 of arr) {
      let tmp4 = discardDraft(substr, item10010);
      continue;
    }
    setDrafts(substr, chat, closure_7);
  }
}
export { takeConjureAttachmentRefs };
export function sendConjureCardReply(projectId, implementation_prompt, arg2) {
  let attachments;
  let clarificationAnswers;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  ({ attachments, clarificationAnswers } = obj);
  if (attachments === undefined) {
    attachments = [];
  }
  const tmp2 = zustandStore.getState().draftsByProject[projectId];
  let chat;
  if (tmp2 != null) {
    chat = tmp2.chat;
  }
  if (chat == null) {
    chat = closure_7;
  }
  if (chat.length > 0) {
    let items1;
    if (chat.every((status) => "ready" === status.status)) {
      items1 = takeConjureAttachmentRefs(projectId, "chat");
    }
    const items = [];
    HermesBuiltin.arraySpread(items, items1, HermesBuiltin.arraySpread(items, attachments, 0));
    const obj2 = { queueBehindTurn: true, clarificationAnswers };
    sendUserMessage(projectId, implementation_prompt, items, obj2);
  }
  items1 = [];
}
