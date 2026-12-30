// Module ID: 7987
// Function ID: 7988
// Name: conjureAgentHiddenMessages
// Dependencies: [109, 5996, 2]
// Exports: dismissConjureAgentHiddenUpsell, isConjureAgentHiddenMessage, resetConjureAgentHiddenMode, setConjureAgentHiddenMode, useConjureAgentHiddenMode, useConjureAgentHiddenUpsellDismissed, withConjureAgentHiddenPrefix

// Module 7987 (conjureAgentHiddenMessages)
import ZustandStore from "ZustandStore" /* 5996 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import size from "module_2" /* 2 */;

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
let c2 = "!!";
let closure_3 = { enabledByProject: {}, upsellDismissed: false };
const React = ZustandStore.createZustandStore(() => closure_3);
const result = size.fileFinishedImporting("modules/conjure/chat/conjureAgentHiddenMessages.tsx");

export const CONJURE_AGENT_HIDDEN_PREFIX = "!!";
export function isConjureAgentHiddenMessage(content) {
  const trimStartResult = content.trimStart();
  return trimStartResult.startsWith(c2);
}
export function withConjureAgentHiddenPrefix(conjureTypedMentions) {
  let tmp2 = conjureTypedMentions;
  const trimStartResult = conjureTypedMentions.trimStart();
  if (!trimStartResult.startsWith(c2)) {
    let combined = tmp;
    if ("" !== conjureTypedMentions.trim()) {
      const _HermesInternal = HermesInternal;
      combined = "" + tmp + " " + conjureTypedMentions;
    }
    tmp2 = combined;
  }
  return tmp2;
}
export function useConjureAgentHiddenMode(projectId) {
  let closure_0 = projectId;
  return React.useState((arg0) => true === arg0.enabledByProject[closure_0]);
}
export function setConjureAgentHiddenMode(projectId, arg1) {
  let obj3;
  const enabledByProject = React.getState().enabledByProject;
  if (true === enabledByProject[projectId] !== arg1) {
    if (arg1) {
      const obj2 = { enabledByProject: obj3 };
      obj3 = {};
      const setState = obj.setState;
      const merged = Object.assign(enabledByProject);
      obj3[projectId] = true;
      setState(obj2);
    } else {
      const items = [projectId];
      const obj4 = { enabledByProject: _objectWithoutProperties(enabledByProject, items.map(_toPropertyKey)) };
      React.setState(obj4);
    }
  }
}
export function useConjureAgentHiddenUpsellDismissed() {
  return React.useState((upsellDismissed) => upsellDismissed.upsellDismissed);
}
export function dismissConjureAgentHiddenUpsell() {
  const obj = React;
  if (!React.getState().upsellDismissed) {
    obj.setState({ upsellDismissed: true });
  }
}
export function resetConjureAgentHiddenMode() {
  React.setState(closure_3);
}
