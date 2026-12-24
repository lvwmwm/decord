// Module ID: 11324
// Function ID: 11325
// Name: startConjureScopeMigration
// Dependencies: [5, 7999, 4, 4499, 1114, 11322, 11025, 1495, 7996, 11325, 11049, 11323, 11327, 2]
// Exports: conjureScopeMigrationMessage, conjureScopeMigrationRequestMaxLength, default, sendConjureCopyConversion, sendConjureScopeMigrationMessage

// Module 11324 (startConjureScopeMigration)
import logger_Logger from "logger/Logger" /* 4 */;
import intl2 from "intl" /* 1114 */;
import retryAsyncDefault from "retryAsync" /* 1495 */;
import _modDef4499 from "module_4499" /* 4499 */;
import createNonce from "createNonce" /* 11025 */;
import conjureUserMessageLimit from "conjureUserMessageLimit" /* 11322 */;
import conjureSendToProject from "conjureSendToProject" /* 11325 */;
import openConjureProjectInBuilderDefault from "openConjureProjectInBuilder" /* 11327 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7999 */;
import size from "module_2" /* 2 */;

let closure_3, closure_5, err;

function sendWithRetry() {
  return obj(...arguments);
}
let obj = function _sendWithRetry() {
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
              err = tmp;
              const obj6 = createNonce;
              closure_3 = obj6.createNonce();
              c6 = 1;
              c7 = 2;
              c8 = 1;
              const obj4 = {
                maxAttempts: 2,
                delayMs() {
                          return 1500;
                        },
                beforeRetry() {
                          obj = projectId(closure_2_2[8]);
                          return obj.forgetEarlyTicket(closure_1_0);
                        }
              };
              const obj5 = { value: retryAsyncDefault(() => closure_1_2(closure_1_3), obj4), done: false };
              return obj5;
            }
          } else if (1 === c7) {
            c6 = 0;
            err = closure_5;
            const obj7 = { projectId, err };
            closure_132_5.warn(closure_1, obj7);
            c8 = 3;
            return { value: false, done: true };
          } else if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            c8 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c6 = 0;
            c8 = 3;
            return { value: true, done: true };
          }
        } catch (tmp14) {
          closure_5 = tmp14;
          if (0 === c6) {
            c8 = 3;
            throw tmp14;
          } else {
            c7 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
function sendConjureScopeMigration(id, removed) {
  const conjureProjectHasBuild = id(11049).conjureProjectHasBuild;
  id(11049);
  const publishStatus = ConjurePublishStatusStore.getPublishStatus(id.id);
  let publishState;
  if (publishStatus != null) {
    publishState = publishStatus.publishState;
  }
  const result = conjureProjectHasBuild(id, publishState);
  const intl = tmp(1114).intl;
  const string = intl.string;
  if (result) {
    const stringResult = string(obj[removed]);
    const trim = "".trim;
    const trimmed = "".trim();
    let combined = stringResult;
    if ("" !== trimmed) {
      const _HermesInternal = HermesInternal;
      combined = "" + stringResult + "\n\n" + trimmed;
    }
    let stringResult1 = combined;
  } else {
    stringResult1 = string(obj2[removed]);
  }
  const tmpResult = id(11323);
  id = id.id;
  tmpResult.watchConjureMoveTurn(id.id, sendWithRetry(id, "scope migration message failed", (nonce) => {
    obj = conjureSendToProject;
    return obj.sendConjureMessageToProject(id, stringResult1, nonce);
  }));
}
const logger = new logger_Logger.Logger("startConjureScopeMigration");
obj = { added: _modDef4499.YXmrDJ, removed: _modDef4499.OYaecm, moved: _modDef4499.EmQX8f };
let obj2 = { added: _modDef4499.QxOTur, removed: _modDef4499.vmlwZE, moved: _modDef4499.Ot15Gc };
let result = size.fileFinishedImporting("modules/conjure/server_share/startConjureScopeMigration.tsx");

export default function startConjureScopeMigration(id, removed) {
  openConjureProjectInBuilderDefault(id);
  sendConjureScopeMigration(id, removed);
};
export function conjureScopeMigrationMessage(arg0) {
  let str = arg1;
  if (arg1 === undefined) {
    str = "";
  }
  const intl = intl2.intl;
  const stringResult = intl.string(obj[arg0]);
  const trimmed = str.trim();
  let combined = stringResult;
  if ("" !== trimmed) {
    const _HermesInternal = HermesInternal;
    combined = "" + stringResult + "\n\n" + trimmed;
  }
  return combined;
}
export function conjureScopeMigrationRequestMaxLength() {
  const values = Object.values(obj);
  const items = [
    ...values.map((item) => {
      const intl = intl2.intl;
      return intl.string(item).length;
    })
  ];
  const applyResult = max.apply(items);
  return conjureUserMessageLimit.CONJURE_USER_MESSAGE_MAX_LENGTH - applyResult - 2;
}
export function sendConjureScopeMigrationMessage(id, intl) {
  let closure_0 = id;
  let closure_1 = intl;
  return sendWithRetry(id, "scope migration message failed", (nonce) => {
    obj = conjureSendToProject;
    return obj.sendConjureMessageToProject(id, stringResult1, nonce);
  });
}
export function sendConjureCopyConversion(projectId, trimmed, combined) {
  let closure_0 = projectId;
  const changes = trimmed;
  const fallbackContent = combined;
  return sendWithRetry(projectId, "copy conversion message failed", (nonce) => {
    obj = conjureSendToProject;
    obj2 = { changes, fallbackContent, nonce };
    return obj.sendConjureCopyConversionToProject(projectId, obj2);
  });
}
export { sendConjureScopeMigration };
