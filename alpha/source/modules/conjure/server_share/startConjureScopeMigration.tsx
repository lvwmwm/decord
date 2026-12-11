// Module ID: 10824
// Function ID: 10825
// Name: startConjureScopeMigration
// Dependencies: [5, 7825, 4, 4381, 1113, 10825, 10819, 1492, 10826, 7822, 10828, 10829, 2]
// Exports: conjureScopeMigrationMessage, conjureScopeMigrationRequestMaxLength, default

// Module 10824 (startConjureScopeMigration)
import logger_Logger from "logger/Logger" /* 4 */;
import intl2 from "intl" /* 1113 */;
import retryAsyncDefault from "retryAsync" /* 1492 */;
import _modDef4381 from "module_4381" /* 4381 */;
import createNonce from "createNonce" /* 10819 */;
import conjureUserMessageLimit from "conjureUserMessageLimit" /* 10825 */;
import openConjureProjectInBuilderDefault from "openConjureProjectInBuilder" /* 10829 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7825 */;
import size from "module_2" /* 2 */;

let closure_2, closure_4, err;

function sendConjureScopeMigrationMessage() {
  return obj(...arguments);
}
let obj = function _sendConjureScopeMigrationMessage() {
  obj = _asyncToGenerator(async (projectId, arg1) => {
    let closure_1 = arg1;
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    return (async (arg0, value) => {
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              err = tmp;
              const obj6 = createNonce;
              closure_2 = obj6.createNonce();
              c5 = 1;
              c6 = 2;
              c7 = 1;
              const obj4 = {
                maxAttempts: 2,
                delayMs() {
                          return 1500;
                        },
                beforeRetry() {
                          obj = projectId(closure_2_2[9]);
                          return obj.forgetEarlyTicket(closure_1_0);
                        }
              };
              const obj5 = {
                value: retryAsyncDefault(() => {
                          obj = projectId(closure_2_2[8]);
                          return obj.sendConjureMessageToProject(closure_1_0, closure_1_1, closure_1_2);
                        }, obj4),
                done: false
              };
              return obj5;
            }
          } else if (1 === c6) {
            c5 = 0;
            err = closure_4;
            const obj7 = { projectId, err };
            closure_131_5.warn("scope migration message failed", obj7);
            c7 = 3;
            return { value: false, done: true };
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c5 = 0;
            c7 = 3;
            return { value: true, done: true };
          }
        } catch (tmp13) {
          closure_4 = tmp13;
          if (0 === c5) {
            c7 = 3;
            throw tmp13;
          } else {
            c6 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
function sendConjureScopeMigration(id, removed) {
  let stringResult1;
  let tmp3;
  let tmp9;
  const publishStatus = ConjurePublishStatusStore.getPublishStatus(id.id);
  let publishState;
  if (publishStatus != null) {
    publishState = publishStatus.publishState;
  }
  if (null != publishState) {
    tmp3 = "nothing_built" !== publishState;
  } else {
    const prop = id.preview_supported_surfaces;
    let num;
    if (prop != null) {
      num = prop.length;
    }
    if (num == null) {
      num = 0;
    }
    tmp3 = num > 0;
    if (!tmp3) {
      const supported_surfaces = id.supported_surfaces;
      let num3;
      if (supported_surfaces != null) {
        num3 = supported_surfaces.length;
      }
      if (num3 == null) {
        num3 = 0;
      }
      tmp3 = num3 > 0;
    }
  }
  const intl = intl2.intl;
  const string = intl.string;
  if (tmp3) {
    const stringResult = string(obj[removed]);
    const trim = "".trim;
    const trimmed = "".trim();
    let combined = stringResult;
    if ("" !== trimmed) {
      const _HermesInternal = HermesInternal;
      combined = "" + stringResult + "\n\n" + trimmed;
    }
    stringResult1 = combined;
    tmp9 = tmp4;
  } else {
    stringResult1 = string(obj2[removed]);
    tmp9 = tmp4;
  }
  const tmp9Result = tmp9(10828);
  tmp9Result.watchConjureMoveTurn(id.id, sendConjureScopeMigrationMessage(id.id, stringResult1));
}
const logger = new logger_Logger.Logger("startConjureScopeMigration");
obj = { added: _modDef4381.YXmrDJ, removed: _modDef4381.OYaecm, moved: _modDef4381.EmQX8f };
const obj2 = { added: _modDef4381.QxOTur, removed: _modDef4381.vmlwZE, moved: _modDef4381.Ot15Gc };
const result = size.fileFinishedImporting("modules/conjure/server_share/startConjureScopeMigration.tsx");

export default function startConjureScopeMigration(id, removed) {
  openConjureProjectInBuilderDefault(id);
  sendConjureScopeMigration(id, removed);
};
export function conjureScopeMigrationMessage(added, trimmed) {
  let str = trimmed;
  if (trimmed === undefined) {
    str = "";
  }
  const intl = intl2.intl;
  const stringResult = intl.string(obj[added]);
  trimmed = str.trim();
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
export { sendConjureScopeMigrationMessage };
export { sendConjureScopeMigration };
