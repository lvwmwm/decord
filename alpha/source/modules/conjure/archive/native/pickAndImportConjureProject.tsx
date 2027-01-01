// Module ID: 11404
// Function ID: 11405
// Name: pickAndImportConjureProject
// Dependencies: [5, 11405, 6116, 11419, 1114, 4499, 2]
// Exports: default, importPickedConjureArchiveFile

// Module 11404 (pickAndImportConjureProject)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let archive, bytes, closure_3, guildId, modelSettings, onImporting;

function importArchiveBlob() {
  return obj(...arguments);
}
let obj = function _importArchiveBlob() {
  obj = _asyncToGenerator(async (guildId) => {
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    const iter = (async (arg0, value) => {
      let c0;
      let c1;
      let c2;
      let c3;
      if (c6 === 2) {
        c6 = 3;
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
          let closure_4;
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp;
              let closure_1 = tmp4;
              guildId = undefined;
              modelSettings = undefined;
              ({ guildId: c0, modelSettings: c1, archive: c2, onImporting: c3 } = closure_0);
              closure_4 = undefined;
              c5 = 1;
              c6 = 1;
              return { value: "formatToPlainString", done: true };
            }
          } else if (1 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              const obj9 = closure_130_0(closure_130_2[1]);
              closure_4 = obj9.describeConjureArchiveRejection(tmp);
              if (null != closure_4) {
                const obj5 = closure_130_0(closure_130_2[2]);
                obj5.presentError(closure_4);
                c6 = 3;
                return { value: null, done: true };
              } else {
                tmp37(true);
                c4 = 2;
                c5 = 4;
                c6 = 1;
                const obj7 = { guildId, modelSettings, archive: tmp.bytes, fileName: tmp.name };
                const obj8 = { value: closure_130_1(closure_130_2[3])(obj7), done: false };
                return obj8;
              }
            }
          } else if (2 === c5) {
            c4 = 0;
            tmp37(false);
            throw closure_3;
          } else if (3 === c5) {
            let closure_5 = closure_3;
            const presentError = closure_130_0(closure_130_2[2]).presentError;
            closure_130_0(closure_130_2[2]);
            const obj3 = closure_130_0(closure_130_2[3]);
            presentError(obj3.describeImportAsNewProjectFailure(closure_5));
            c4 = 0;
            tmp37(false);
            c6 = 3;
            return { value: null, done: true };
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            tmp37(false);
            c6 = 3;
            return { value, done: true };
          } else {
            c4 = 0;
            tmp37(false);
            c6 = 3;
            return { value, done: true };
          }
        } catch (tmp37) {
          closure_3 = tmp37;
          if (0 === c4) {
            c6 = 3;
            throw tmp37;
          } else if (1 === tmp39) {
            c5 = 2;
          } else {
            c5 = 3;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _pickAndImportConjureProject() {
  obj = _asyncToGenerator(async (guildId) => {
    let c4 = 0;
    let c5 = 0;
    let c3 = 0;
    const iter = (async (arg0, value) => {
      let c0;
      let c1;
      let c2;
      let obj4;
      if (c5 === 2) {
        c5 = 3;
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
        let c3;
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              let closure_2 = tmp;
              let closure_1 = tmp4;
              guildId = undefined;
              modelSettings = undefined;
              onImporting = undefined;
              ({ guildId: c0, modelSettings: c1, onImporting: c2 } = closure_0);
              archive = undefined;
              c4 = 1;
              c5 = 1;
              return { value: "formatToPlainString", done: true };
            }
          } else if (1 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              c3 = 1;
              c4 = 3;
              c5 = 1;
              const obj6 = { value: obj4.pickConjureArchive(), done: false };
              obj4 = closure_130_0(closure_130_2[1]);
              return obj6;
            }
          } else if (2 === c4) {
            c3 = 0;
            const presentError = closure_130_0(closure_130_2[2]).presentError;
            closure_130_0(closure_130_2[2]);
            const intl = closure_130_0(closure_130_2[4]).intl;
            presentError(intl.string(closure_130_1(closure_130_2[5])["Q+l4Hv"]));
            c5 = 3;
            return { value: null, done: true };
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            return { value, done: true };
          } else {
            archive = value;
            c3 = 0;
            let tmp7 = null;
            if (null != archive) {
              obj = { guildId, modelSettings, archive, onImporting };
              tmp7 = closure_130_4(obj);
            }
            c5 = 3;
            return { value: tmp7, done: true };
          }
        } catch (tmp28) {
          if (0 === c3) {
            c5 = 3;
            throw tmp28;
          } else {
            c4 = 2;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _importPickedConjureArchiveFile() {
  obj = _asyncToGenerator(async (guildId) => {
    let c4 = 0;
    let c5 = 0;
    let c3 = 0;
    const iter = (async (arg0, value) => {
      let c0;
      let c1;
      let c2;
      let c3;
      let obj10;
      if (c5 === 2) {
        c5 = 3;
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
          let combined;
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp;
              let closure_1 = tmp4;
              guildId = undefined;
              modelSettings = undefined;
              onImporting = undefined;
              ({ guildId: c0, modelSettings: c1, file: c2, onImporting: c3 } = closure_0);
              bytes = undefined;
              combined = undefined;
              c4 = 1;
              c5 = 1;
              return { value: "formatToPlainString", done: true };
            }
          } else if (1 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              onImporting = 1;
              const uri = tmp.uri;
              const uri2 = tmp.uri;
              if (uri.startsWith("/")) {
                const _HermesInternal = HermesInternal;
                combined = "file://" + uri2;
              } else {
                combined = uri2;
              }
              const _fetch = fetch;
              c4 = 3;
              c5 = 1;
              const obj5 = { value: fetch(combined), done: false };
              return obj5;
            }
          } else if (2 === c4) {
            onImporting = 0;
            const presentError = closure_130_0(closure_130_2[2]).presentError;
            closure_130_0(closure_130_2[2]);
            const intl = closure_130_0(closure_130_2[4]).intl;
            presentError(intl.string(closure_130_1(closure_130_2[5])["Q+l4Hv"]));
            c5 = 3;
            return { value: null, done: true };
          } else if (3 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              onImporting = 0;
              c5 = 3;
              return { value, done: true };
            } else {
              c4 = 4;
              c5 = 1;
              const obj7 = { value: value.blob(), done: false };
              return obj7;
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            onImporting = 0;
            c5 = 3;
            return { value, done: true };
          } else {
            bytes = value;
            onImporting = 0;
            const obj9 = { guildId, modelSettings, archive: obj10, onImporting };
            c5 = 3;
            obj10 = { bytes, name: tmp.name, contentType: tmp.contentType };
            obj = { value: closure_130_4(obj9), done: true };
            return obj;
          }
        } catch (tmp19) {
          if (0 === onImporting) {
            c5 = 3;
            throw tmp19;
          } else {
            c4 = 2;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
const result = size.fileFinishedImporting("modules/conjure/archive/native/pickAndImportConjureProject.tsx");

export default function pickAndImportConjureProject() {
  return obj(...arguments);
};
export function importPickedConjureArchiveFile() {
  return obj(...arguments);
}
