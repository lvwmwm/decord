// Module ID: 19656
// Function ID: 19657
// Name: importConjureArchiveAsNewProject
// Dependencies: [5, 19644, 19266, 7884, 7892, 2]
// Exports: default, describeImportAsNewProjectFailure

// Module 19656 (importConjureArchiveAsNewProject)
import ConjureCreateErrors from "ConjureCreateErrors" /* 7892 */;
import conjureArchiveRequests from "conjureArchiveRequests" /* 19266 */;
import createConjureProjectAndOpenDefault from "createConjureProjectAndOpen" /* 19644 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let c5, c6, closure_2, closure_3, dependencyMap, importDefault;

class ConjureImportAsNewProjectError extends Error {
  constructor(importError) {
    const tmp2 = new tmp("import failed", new.target);
    tmp2.importError = importError;
    return tmp2;
  }
}
let result = size.fileFinishedImporting("modules/conjure/archive/importConjureArchiveAsNewProject.tsx");

export default function importConjureArchiveAsNewProject(arg0) {
  let guildId;
  let modelSettings;
  ({ archive: require, fileName: importDefault } = arg0);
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
    let closure_0;
    let closure_1;
    let obj3;
    let obj5;
    if (c6 === 2) {
      c6 = 3;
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
      let c4;
      try {
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_2 = tmp;
            importDefault = tmp4;
            c4 = 1;
            c5 = 3;
            c6 = 1;
            const obj6 = { value: obj5.importProjectArchive(require, require, importDefault), done: false };
            obj5 = require("conjureArchiveRequests");
            return obj6;
          }
        } else if (1 === c5) {
          importDefault = closure_3;
          c4 = 2;
          c5 = 4;
          c6 = 1;
          const obj7 = { value: obj3.deleteProject(require), done: false };
          obj3 = require("ConjureActionCreators");
          return obj7;
        } else {
          if (2 === c5) {
            c4 = 0;
          } else if (3 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              c6 = 3;
              const obj8 = { value, done: true };
              return obj8;
            } else {
              c4 = 0;
              c6 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c4 = 0;
          }
          const self = this;
          throw new c4(importDefault);
        }
      } catch (tmp21) {
        closure_3 = tmp21;
        if (0 === c4) {
          c6 = 3;
          throw tmp21;
        } else if (1 === tmp23) {
          c5 = 1;
        } else {
          c5 = 2;
        }
      }
    }
  });
  return tmp(obj);
};
export function describeImportAsNewProjectFailure(importError) {
  let result;
  if (importError instanceof ConjureImportAsNewProjectError) {
    const tmpResult = conjureArchiveRequests;
    result = tmpResult.describeImportFailure(importError.importError);
  } else {
    const tmpResult2 = ConjureCreateErrors;
    result = tmpResult2.getConjureCreateErrorMessage(importError);
  }
  return result;
}
