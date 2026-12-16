// Module ID: 19650
// Function ID: 19651
// Name: pickAndImportConjureProject
// Dependencies: [5, 19322, 6021, 1114, 4451, 19651, 2]
// Exports: default

// Module 19650 (pickAndImportConjureProject)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let closure_2, guildId, modelSettings;

let obj = function _pickAndImportConjureProject() {
  obj = _asyncToGenerator(async (guildId) => {
    let closure_3;
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    const iter = (async (arg0, value) => {
      let c0;
      let c1;
      let c2;
      let obj7;
      if (c6 === 2) {
        c6 = 3;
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
        let tmp49;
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
              ({ guildId: c0, modelSettings: c1, onImporting: c2 } = closure_0);
              tmp49 = undefined;
              closure_4 = undefined;
              c5 = 1;
              c6 = 1;
              return { value: "format", done: true };
            }
          } else if (1 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              c4 = 1;
              c5 = 3;
              c6 = 1;
              const obj8 = { value: obj7.pickConjureArchive(), done: false };
              obj7 = closure_130_0(closure_130_2[1]);
              return obj8;
            }
          } else if (2 === c5) {
            c4 = 0;
            const presentError2 = closure_130_0(closure_130_2[2]).presentError;
            closure_130_0(closure_130_2[2]);
            const intl = closure_130_0(closure_130_2[3]).intl;
            presentError2(intl.string(closure_130_1(closure_130_2[4])["Q+l4Hv"]));
            c6 = 3;
            return { value: null, done: true };
          } else if (3 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              c6 = 3;
              return { value, done: true };
            } else {
              tmp49 = value;
              c4 = 0;
              if (null == tmp49) {
                c6 = 3;
                return { value: null, done: true };
              } else {
                const obj12 = closure_130_0(closure_130_2[1]);
                closure_4 = obj12.describeConjureArchiveRejection(tmp49);
                if (null != closure_4) {
                  const obj5 = closure_130_0(closure_130_2[2]);
                  obj5.presentError(closure_4);
                  c6 = 3;
                  return { value: null, done: true };
                } else {
                  tmp(true);
                  c4 = 3;
                  c5 = 6;
                  c6 = 1;
                  const obj10 = { guildId, modelSettings, archive: tmp49.bytes, fileName: tmp49.name };
                  const obj11 = { value: closure_130_1(closure_130_2[5])(obj10), done: false };
                  return obj11;
                }
              }
            }
          } else if (4 === c5) {
            c4 = 0;
            tmp(false);
            throw tmp49;
          } else if (5 === c5) {
            let closure_5 = tmp49;
            const presentError = closure_130_0(closure_130_2[2]).presentError;
            closure_130_0(closure_130_2[2]);
            const obj3 = closure_130_0(closure_130_2[5]);
            presentError(obj3.describeImportAsNewProjectFailure(closure_5));
            c4 = 0;
            tmp(false);
            c6 = 3;
            return { value: null, done: true };
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            tmp(false);
            c6 = 3;
            return { value, done: true };
          } else {
            c4 = 0;
            tmp(false);
            c6 = 3;
            return { value, done: true };
          }
        } catch (tmp49) {
          if (0 === c4) {
            c6 = 3;
            throw tmp49;
          } else if (1 === c4) {
            c5 = 2;
          } else if (2 === c4) {
            c5 = 4;
          } else {
            c5 = 5;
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
