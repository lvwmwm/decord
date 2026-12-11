// Module ID: 10860
// Function ID: 10861
// Name: ConjurePublishEvalStore
// Dependencies: [504, 10861, 572, 2]

// Module 10860 (ConjurePublishEvalStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import ConjurePublishEvalTypes from "ConjurePublishEvalTypes" /* 10861 */;
import size from "module_2" /* 2 */;

let closure_3;

function handleAnswered(publishTurnId) {
  const pending = closure_3.pending;
  let flag = null != pending;
  publishTurnId = publishTurnId.publishTurnId;
  if (flag) {
    flag = pending.projectId === tmp;
  }
  if (flag) {
    flag = pending.publishTurnId === publishTurnId;
  }
  if (flag) {
    closure_3 = { pending: null };
    flag = true;
  }
  return flag;
}
function handleProjectGone(projectId) {
  const pending = closure_3.pending;
  let projectId1;
  projectId = projectId.projectId;
  if (pending != null) {
    projectId1 = pending.projectId;
  }
  let flag = projectId1 === projectId;
  if (flag) {
    closure_3 = { pending: null };
    flag = true;
  }
  return flag;
}
let obj = { pending: null };
const _false = obj;
const PersistedStore = get_initializedDefault.PersistedStore;
class ConjurePublishEvalStore extends PersistedStore {
  initialize(pending) {
    pending = undefined;
    if (pending != null) {
      pending = pending.pending;
    }
    if (pending == null) {
      pending = null;
    }
    if (null != pending) {
      let obj2;
      obj = ConjurePublishEvalTypes;
      const _Date = Date;
      if (!obj.isConjurePublishEvalExpired(pending, Date.now())) {
        obj2 = { pending };
      }
      closure_3 = obj2;
    }
    obj2 = obj;
  }
  getState() {
    return closure_3;
  }
  getPending() {
    return closure_3.pending;
  }
}
const prototype = ConjurePublishEvalStore.prototype;
ConjurePublishEvalStore.displayName = "ConjurePublishEvalStore";
ConjurePublishEvalStore.persistKey = "ConjurePublishEval";
let obj2 = {
  CONJURE_PUBLISH_EVAL_PENDING: function handlePending(pending) {
    closure_3 = { pending: pending.pending };
    return true;
  },
  CONJURE_PUBLISH_EVAL_SUBMITTED: handleAnswered,
  CONJURE_PUBLISH_EVAL_DISMISSED: handleAnswered,
  CONJURE_PROJECT_DELETE_SUCCESS: handleProjectGone,
  CONJURE_PUBLISH_EVAL_PROJECT_GONE: handleProjectGone
};
const conjurePublishEvalStore = new ConjurePublishEvalStore(DispatcherDefault, obj2);
const result = size.fileFinishedImporting("modules/conjure/publish_eval/ConjurePublishEvalStore.tsx");

export default conjurePublishEvalStore;
