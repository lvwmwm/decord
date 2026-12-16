// Module ID: 19643
// Function ID: 19644
// Name: createConjureProjectFromPrompt
// Dependencies: [5, 7934, 19644, 7884, 1114, 4451, 7892, 2]
// Exports: default, describeConjurePromptCreateFailure

// Module 19643 (createConjureProjectFromPrompt)
import _modDef4451 from "module_4451" /* 4451 */;
import ConjureCreateErrors from "ConjureCreateErrors" /* 7892 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7934 */;
import createConjureProjectAndOpenDefault from "createConjureProjectAndOpen" /* 19644 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c4, c5, closure_2, dependencyMap, importDefault;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
class ConjurePromptUploadError extends Error {
}
const result = size.fileFinishedImporting("modules/conjure/create/createConjureProjectFromPrompt.tsx");

export default function createConjureProjectFromPrompt(arg0) {
  let guildId;
  let modelSettings;
  ({ prompt: require, upload: importDefault } = arg0);
  ({ guildId, modelSettings } = arg0);
  let obj = {
    guildId,
    modelSettings,
    start() {
      return closure_2(...arguments);
    }
  };
  const tmp = createConjureProjectAndOpenDefault;
  dependencyMap = _asyncToGenerator(async function(arg0, value) {
    let v2;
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
        return { value: "IconComponent", done: "IconComponent" };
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
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_2 = tmp;
            importDefault = [];
            if (null != importDefault) {
              c3 = 1;
              c4 = 3;
              c5 = 1;
              const obj5 = { value: tmp26(tmp25), done: false };
              return obj5;
            }
          }
        } else if (1 === c4) {
          c3 = 2;
          let obj3 = closure_0(closure_2[3]);
          c4 = 4;
          c5 = 1;
          const obj6 = { value: obj3.deleteProject(closure_0), done: false };
          return obj6;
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
              const obj7 = { value, done: true };
              return obj7;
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
        obj3 = c4(closure_0, closure_130_0, importDefault);
        c5 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp19) {
        if (0 === c3) {
          c5 = 3;
          throw tmp19;
        } else if (1 === tmp20) {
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
    stringResult = intl.string(_modDef4451["903H7m"]);
  } else {
    const tmpResult = ConjureCreateErrors;
    stringResult = tmpResult.getConjureCreateErrorMessage(reason);
  }
  return stringResult;
}
