// Module ID: 11397
// Function ID: 11398
// Name: createConjureProjectFromPrompt
// Dependencies: [5, 8052, 11398, 7989, 1114, 4499, 7999, 2]
// Exports: default, describeConjurePromptCreateFailure

// Module 11397 (createConjureProjectFromPrompt)
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureCreateErrors from "ConjureCreateErrors" /* 7999 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8052 */;
import createConjureProjectAndOpenDefault from "createConjureProjectAndOpen" /* 11398 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c4, c5, importDefault;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
class ConjurePromptUploadError extends Error {
}
const result = size.fileFinishedImporting("modules/conjure/create/createConjureProjectFromPrompt.tsx");

export default function createConjureProjectFromPrompt(arg0) {
  let guildId;
  let modelSettings;
  ({ prompt: require, upload: importDefault, startedAt: dependencyMap, optimisticNonce: _asyncToGenerator } = arg0);
  ({ guildId, modelSettings } = arg0);
  let obj = {
    guildId,
    modelSettings,
    start() {
      return closure_4(...arguments);
    }
  };
  const tmp = createConjureProjectAndOpenDefault;
  let closure_4 = _asyncToGenerator(async function(arg0, value) {
    let closure_1;
    let closure_0 = arg0;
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
        return { value: "JSON", done: null };
      }
    } else {
      let c3;
      try {
        let closure_2;
        let tmp15Result;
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
            closure_2 = tmp;
            importDefault = [];
            if (null != importDefault) {
              c3 = 1;
              c4 = 3;
              c5 = 1;
              const obj4 = { value: tmp35(tmp34), done: false };
              return obj4;
            }
          }
        } else if (1 === c4) {
          c3 = 2;
          tmp15Result = closure_0(closure_2[3]);
          c4 = 4;
          c5 = 1;
          const obj5 = { value: tmp15Result.deleteProject(closure_0), done: false };
          return obj5;
        } else {
          if (2 === c4) {
            c3 = 0;
          } else if (3 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              importDefault = value;
              c3 = 0;
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
          }
          const self = this;
          throw new c5();
        }
        tmp15Result = closure_130_2;
        const tmp15 = c4;
        if (null != closure_130_2) {
          const obj7 = { startedAt: closure_130_2, optimisticNonce: closure_130_3 };
          tmp15Result = obj7;
        }
        tmp15Result = tmp15(tmp16, tmp17, tmp18, tmp15Result);
        c5 = 3;
        return { value: "JSON", done: null };
      } catch (tmp28) {
        if (0 === c3) {
          c5 = 3;
          throw tmp28;
        } else if (1 === tmp29) {
          c4 = 1;
        } else {
          c4 = 2;
        }
      }
    }
  });
  return tmp(obj);
};
export function describeConjurePromptCreateFailure(reason) {
  let stringResult;
  if (reason instanceof ConjurePromptUploadError) {
    const intl = tmp(1114).intl;
    stringResult = intl.string(_modDef4499["903H7m"]);
  } else {
    const tmpResult = ConjureCreateErrors;
    stringResult = tmpResult.getConjureCreateErrorMessage(reason);
  }
  return stringResult;
}
