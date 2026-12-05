// Module ID: 15036
// Function ID: 15037
// Name: conjurePreviewAddBotPromptConnection
// Dependencies: [5, 5370, 7797, 572, 7755, 7760, 2]

// Module 15036 (conjurePreviewAddBotPromptConnection)
import DispatcherDefault from "Dispatcher" /* 572 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7755 */;
import conjureProjectSockets from "conjureProjectSockets" /* 7760 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7797 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5370 */;
import size from "module_2" /* 2 */;

let closure_2, closure_3, set;

function conjurePreviewBotAdded(arg0) {
  const integrationStatus = ConjureProjectStore.getIntegrationStatus(arg0);
  let prop;
  if (integrationStatus != null) {
    prop = integrationStatus.integration_installed;
  }
  let tmp3 = true === prop;
  if (tmp3) {
    let tmp6;
    const obj = conjureBotPermissions;
    const tmp4 = require;
    if (obj.approvesConjureProjectPermissions(integrationStatus)) {
      const tmp4Result = tmp4(7797);
      tmp6 = null == tmp4Result.conjurePendingBotPermissions(integrationStatus);
    } else {
      tmp6 = true !== integrationStatus.bot_permissions_changed;
    }
    tmp3 = tmp6;
  }
  return tmp3;
}
let previewAddBotPromptFrameHandlers = function _answerIfBotReady() {
  const obj = _asyncToGenerator(async (projectId, _prompt) => {
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      let obj4;
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: "JSON" };
        }
      } else {
        try {
          let c2;
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_3 = tmp;
              closure_2 = tmp4;
              c2 = true;
              c4 = 1;
              c5 = 2;
              c6 = 1;
              const obj6 = { value: obj4.getProject(projectId), done: false };
              obj4 = ConjureActionCreators;
              return obj6;
            }
          } else {
            if (1 === c5) {
              c4 = 0;
              c2 = false;
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              c6 = 3;
              return { value, done: true };
            } else {
              c4 = 0;
            }
            if (closure_131_6.get(projectId) === _prompt.id) {
              const tmp37 = c2;
              if (tmp37) {
                if (closure_131_5(projectId)) {
                  closure_131_8(projectId, _prompt.id, "added");
                }
              }
              const obj7 = { type: "CONJURE_PREVIEW_ADD_BOT_PROMPT_SET", projectId, prompt: _prompt };
              const obj2 = closure_131_1(closure_131_2[3]);
              obj2.dispatch(obj7);
            }
            c6 = 3;
            return { value: "JSON", done: "JSON" };
          }
        } catch (tmp31) {
          if (0 === c4) {
            c6 = 3;
            throw tmp31;
          } else {
            c5 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
function answerConjurePreviewAddBotPrompt(projectId, id, added, arg3) {
  let closure_0 = id;
  let closure_1 = added;
  let items = arg3;
  if (arg3 === undefined) {
    items = [];
  }
  const obj = conjureProjectSockets;
  let flag = obj.sendOnConjureSocket(projectId, "preview bot answer", (sendPreviewBotAnswer) => sendPreviewBotAnswer.sendPreviewBotAnswer(closure_0, closure_1, items));
  if (flag) {
    const obj3 = { type: "CONJURE_PREVIEW_ADD_BOT_PROMPT_SET", projectId, prompt: null };
    const obj2 = DispatcherDefault;
    obj2.dispatch(obj3);
    flag = true;
  }
  return flag;
}
const map = new Map();
previewAddBotPromptFrameHandlers = {
  preview_add_bot_prompt(prompt, projectId) {
    function answerIfBotReady() {
      return previewAddBotPromptFrameHandlers(...arguments);
    }
    projectId = projectId.projectId;
    const _prompt = prompt.prompt;
    let id;
    set = map.set;
    if (_prompt != null) {
      id = _prompt.id;
    }
    if (id == null) {
      id = null;
    }
    const result = set(projectId, id);
    if (null != _prompt) {
      const integrationStatus = ConjureProjectStore.getIntegrationStatus(projectId);
      let prop;
      if (integrationStatus != null) {
        prop = integrationStatus.integration_installed;
      }
      let tmp7 = true === prop;
      if (tmp7) {
        let tmp10;
        const obj = conjureBotPermissions;
        const tmp8 = require;
        if (obj.approvesConjureProjectPermissions(integrationStatus)) {
          const tmp8Result = tmp8(7797);
          tmp10 = null == tmp8Result.conjurePendingBotPermissions(integrationStatus);
        } else {
          tmp10 = true !== integrationStatus.bot_permissions_changed;
        }
        tmp7 = tmp10;
      }
      if (tmp7) {
        answerIfBotReady(projectId, _prompt);
      }
    }
    const obj3 = DispatcherDefault;
    obj3.dispatch({ type: "CONJURE_PREVIEW_ADD_BOT_PROMPT_SET", projectId, prompt: _prompt });
  }
};
let result = size.fileFinishedImporting("modules/conjure/preview_add_bot_prompt/conjurePreviewAddBotPromptConnection.tsx");

export { conjurePreviewBotAdded };
export { previewAddBotPromptFrameHandlers };
export { answerConjurePreviewAddBotPrompt };
