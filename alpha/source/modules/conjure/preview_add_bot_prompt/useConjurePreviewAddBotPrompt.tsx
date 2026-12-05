// Module ID: 18858
// Function ID: 18859
// Name: useConjurePreviewAddBotPrompt
// Dependencies: [5, 32, 19, 5370, 7810, 504, 7797, 10731, 15044, 18859, 15036, 2]
// Exports: useConjurePreviewAddBotPrompt

// Module 18858 (useConjurePreviewAddBotPrompt)
import conjureBotPermissions from "conjureBotPermissions" /* 7797 */;
import conjurePreviewAddBotPromptConnection from "conjurePreviewAddBotPromptConnection" /* 15036 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5370 */;
import ConjurePreviewAddBotPromptStore from "ConjurePreviewAddBotPromptStore" /* 7810 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c4, c5, closure_6;

let result = size.fileFinishedImporting("modules/conjure/preview_add_bot_prompt/useConjurePreviewAddBotPrompt.tsx");

export function useConjurePreviewAddBotPrompt(projectId, guildId) {
  let adding;
  let id;
  let stateFromStores;
  _require = projectId;
  let closure_1 = guildId;
  let obj = require("get initialized");
  let items = [id];
  const items1 = [projectId];
  stateFromStores = obj.useStateFromStores(items, () => {
    let _prompt = null;
    if (null != projectId) {
      _prompt = ConjurePreviewAddBotPromptStore.getPrompt(tmp);
    }
    return _prompt;
  }, items1);
  let obj2 = require("get initialized");
  const items2 = [closure_6];
  const items3 = [projectId];
  const stateFromStores1 = obj2.useStateFromStores(items2, () => {
    let result = null;
    if (null != projectId) {
      const obj = conjureBotPermissions;
      result = obj.conjurePendingBotPermissions(ConjureProjectStore.getIntegrationStatus(tmp));
    }
    return result;
  }, items3);
  let obj3 = adding;
  const items4 = [stateFromStores1];
  const memo = adding.useMemo(() => {
    let items;
    if (null == stateFromStores1) {
      items = [];
    } else {
      const obj = conjureBotPermissions;
      items = obj.conjureBotPermissionNames(tmp);
    }
    return items;
  }, items4);
  const tmp4 = memo(adding.useState(false), 2);
  adding = tmp4[0];
  closure_6 = tmp4[1];
  id = undefined;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  if (id == null) {
    id = null;
  }
  const items5 = [id, guildId, projectId];
  const onAddBot = obj3.useCallback(stateFromStores1(function*(arg0, value) {
    let _prompt;
    let closure_0;
    let closure_1;
    let closure_2;
    let obj10;
    let obj4;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "JSON" };
      }
    } else {
      let c3;
      try {
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            projectId = undefined;
            if (null != projectId) {
              if (null != id) {
                closure_6(true);
                c3 = 1;
                const integrationStatus = closure_1_6.getIntegrationStatus(projectId);
                const obj14 = projectId(stateFromStores[6]);
                if (obj14.approvesConjureProjectPermissions(integrationStatus)) {
                  let prop;
                  if (integrationStatus != null) {
                    prop = integrationStatus.integration_installed;
                  }
                  if (true !== prop) {
                    c4 = 3;
                    c5 = 1;
                    const obj5 = { value: obj10.requestConjurePreviewBot(projectId), done: false };
                    obj10 = projectId(stateFromStores[8]);
                    return obj5;
                  } else {
                    const obj6 = projectId(stateFromStores[6]);
                    projectId = obj6.conjurePendingBotPermissions(closure_1_6.getIntegrationStatus(closure_129_0));
                    if (null != projectId) {
                      c4 = 4;
                      c5 = 1;
                      const obj9 = { value: tmp(stateFromStores[9])(closure_129_0, projectId), done: false };
                      return obj9;
                    }
                  }
                } else {
                  c4 = 2;
                  c5 = 1;
                  const obj11 = { value: obj4.requestConjureInstallConsent(projectId, tmp), done: false };
                  obj4 = projectId(stateFromStores[7]);
                  return obj11;
                }
              }
            }
            c5 = 3;
            return { value: "JSON", done: "JSON" };
          }
        } else if (1 === c4) {
          c3 = 0;
          closure_129_6(false);
          throw stateFromStores;
        } else if (2 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_129_6(false);
            c5 = 3;
            const obj12 = { value, done: true };
            return obj12;
          }
        } else if (3 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_129_6(false);
            c5 = 3;
            const obj13 = { value, done: true };
            return obj13;
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          closure_129_6(false);
          c5 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c3 = 0;
        closure_129_6(false);
        const obj7 = projectId(stateFromStores[10]);
        let result = obj7.conjurePreviewBotAdded(closure_129_0);
        if (result) {
          _prompt = _prompt.getPrompt(closure_129_0);
          id = undefined;
          if (_prompt != null) {
            id = _prompt.id;
          }
          result = id === closure_129_7;
        }
        if (result) {
          const obj8 = projectId(stateFromStores[10]);
          const result1 = obj8.answerConjurePreviewAddBotPrompt(closure_129_0, closure_129_7, "added");
        }
      } catch (tmp52) {
        stateFromStores = tmp52;
        if (0 === c3) {
          c5 = 3;
          throw tmp52;
        } else {
          c4 = 1;
        }
      }
    }
  }), items5);
  const items6 = [id, projectId];
  const callback1 = obj3.useCallback(() => {
    let tmp2 = null != projectId;
    const tmp = projectId;
    if (tmp2) {
      tmp2 = null != id;
    }
    if (tmp2) {
      const obj = conjurePreviewAddBotPromptConnection;
      const result = obj.answerConjurePreviewAddBotPrompt(tmp, id, "skipped");
    }
  }, items6);
  const items7 = [stateFromStores, memo, adding, onAddBot, callback1];
  return obj3.useMemo(() => {
    let tmp2 = null;
    if (null != stateFromStores) {
      tmp2 = { prompt: tmp, permissions: memo, adding, onAddBot, onDismiss: callback1 };
      const obj = { prompt: tmp, permissions: memo, adding, onAddBot, onDismiss: callback1 };
    }
    return tmp2;
  }, items7);
}
