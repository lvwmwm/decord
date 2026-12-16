// Module ID: 19264
// Function ID: 19265
// Name: conjureProjectActions
// Dependencies: [5, 7934, 7897, 5489, 19265, 6021, 5757, 1114, 4451, 19266, 7771, 6022, 6040, 12677, 19267, 7884, 2]
// Exports: canUnpublishConjureUserApp, copyConjureProjectId, deleteConjureProject, exportConjureProject, importConjureProject

// Module 19264 (conjureProjectActions)
import intl4 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5489 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6022 */;
import CopyIcon from "CopyIcon" /* 6040 */;
import ClipboardUtils from "ClipboardUtils" /* 7771 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7884 */;
import conjureRemoveApp from "conjureRemoveApp" /* 12677 */;
import openConjureRemoveAppAlertDefault from "openConjureRemoveAppAlert" /* 19267 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7934 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7897 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_2, closure_3;

let closure_4;
let hasOwnProperty;
let obj = function _importIntoProject() {
  obj = _asyncToGenerator(async (arg0, arg1) => {
    const name = arg0;
    let closure_1 = arg1;
    let c4 = 0;
    let c5 = 0;
    return (async (arg0, value) => {
      let intl;
      let intl2;
      let intl3;
      let obj8;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let closure_4;
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              let obj3 = { value, done: true };
              return obj3;
            } else {
              closure_2 = undefined;
              closure_3 = undefined;
              closure_4 = undefined;
              let obj5 = require("ConjureArchivePicker");
              c4 = 1;
              c5 = 1;
              let obj4 = { value: obj5.pickConjureArchive(), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            let obj6 = { value, done: true };
            return obj6;
          } else {
            closure_2 = value;
            if (null != closure_2) {
              const obj9 = closure_131_0(closure_131_2[4]);
              closure_4 = obj9.describeConjureArchiveRejection(closure_2);
              if (null == closure_4) {
                let tmp11 = closure_2;
                const obj7 = {
                  key: "ConjureImportOverwrite",
                  title: intl.formatToPlainString(closure_131_1(closure_131_2[8])["Gm+u1+"], obj8),
                  content: intl2.string(closure_131_1(closure_131_2[8]).M7H3sJ),
                  confirmText: intl3.string(closure_131_1(closure_131_2[8]).gFHykw),
                  onConfirm() {
                              return closure_1_3(...arguments);
                            }
                };
                const showConfirmModal = closure_131_0(closure_131_2[6]).showConfirmModal;
                closure_131_0(closure_131_2[6]);
                intl = closure_131_0(closure_131_2[7]).intl;
                const tmp22 = closure_131_2;
                obj8 = { name: name.name };
                intl2 = closure_131_0(closure_131_2[7]).intl;
                intl3 = closure_131_0(closure_131_2[7]).intl;
                closure_3 = closure_131_3(async (arg0, value) => {
                  let closure_0;
                  let obj3;
                  if (c5 === 2) {
                    c5 = 3;
                    throw new TypeError("Generator functions may not be called on executing generators");
                  } else if (tmp3 === 3) {
                    if (arg0 === 1) {
                      throw value;
                    } else if (arg0 === 2) {
                      const obj4 = { value, done: true };
                      return obj4;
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
                          const obj5 = { value, done: true };
                          return obj5;
                        } else {
                          closure_1 = tmp;
                          id = tmp4;
                          if (closure_2_1 != null) {
                            closure_2_1();
                          }
                          c3 = 1;
                          c4 = 2;
                          c5 = 1;
                          const obj6 = { value: obj3.importProjectArchive(id.id, tmp.bytes, tmp.name), done: false };
                          obj3 = id(closure_2[9]);
                          return obj6;
                        }
                      } else {
                        if (1 === c4) {
                          c3 = 0;
                          id = closure_2;
                          const presentError = id(closure_2[5]).presentError;
                          const tmp11 = id(closure_2[5]);
                          const obj2 = id(closure_2[9]);
                          presentError(obj2.describeImportFailure(id));
                        } else if (arg0 === 1) {
                          c5 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c3 = 0;
                          c5 = 3;
                          obj = { value, done: true };
                          return obj;
                        } else {
                          c3 = 0;
                        }
                        c5 = 3;
                        return { value: "IconComponent", done: "IconComponent" };
                      }
                    } catch (tmp22) {
                      closure_2 = tmp22;
                      if (0 === c3) {
                        c5 = 3;
                        throw tmp22;
                      } else {
                        c4 = 1;
                      }
                    }
                  }
                });
                showConfirmModal(obj7);
              } else {
                obj = closure_131_0(closure_131_2[5]);
                obj.presentError(closure_4);
              }
            }
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp33) {
          c5 = 3;
          throw tmp33;
        }
      }
    })();
  });
  return obj(...arguments);
};
({ ensureConnection: closure_4, sendUserMessage: hasOwnProperty } = ConjureConnectionStore);
const isProjectOwner = ConjureProjectStore.isProjectOwner;
let result = size.fileFinishedImporting("modules/conjure/projects/native/conjureProjectActions.tsx");

export function exportConjureProject(project, fn) {
  if (fn != null) {
    fn();
  }
  React3(project.id);
  const id = project.id;
  const intl = intl4.intl;
  hasOwnProperty(id, intl.string(_modDef4451.oU20rd));
}
export function importConjureProject(project, arg1) {
  function importIntoProject() {
    return obj(...arguments);
  }
  const promise = importIntoProject(project, arg1);
  promise.catch(() => {
    const presentError = require("ToastUtils").presentError;
    require("ToastUtils");
    const intl = require("intl").intl;
    presentError(intl.string(_modDef4451["Q+l4Hv"]));
  });
}
export function copyConjureProjectId(project) {
  let intl;
  obj = ClipboardUtils;
  obj.copy(project.id);
  const obj2 = { text: intl.string(_modDef4451.CmfaZG), icon: CopyIcon.CopyIcon };
  const open = ToastActionCreatorsDefault.open;
  ToastActionCreatorsDefault;
  intl = intl4.intl;
  open("CONJURE_PROJECT_ID_COPIED", obj2);
}
export function canUnpublishConjureUserApp(project) {
  let result = isProjectOwner(project);
  if (result) {
    obj = conjureRemoveApp;
    result = obj.isPublishedConjureUserApp(project, ConjurePublishStatusStore.getPublishStatus(project.id));
  }
  return result;
}
export function deleteConjureProject(project, removeTarget) {
  let intl;
  let intl2;
  let intl3;
  let obj3;
  _require = project;
  if (null == removeTarget) {
    const obj2 = {
      key: "ConjureProjectDelete",
      title: intl.formatToPlainString(_modDef4451.CJBhb2, obj3),
      content: intl2.string(_modDef4451["0OmrVn"]),
      confirmText: intl3.string(require("intl").t.oyYWHE),
      onConfirm() {
          obj = ConjureActionCreators;
          const result = obj.deleteProjectInBackground(project.id, () => {
            const presentError = project(closure_1_2[5]).presentError;
            project(closure_1_2[5]);
            const intl = project(closure_1_2[7]).intl;
            return presentError(intl.string(closure_1_1(closure_1_2[8])["0XDHob"]));
          });
        }
    };
    const showConfirmModal = require("AlertModal").showConfirmModal;
    require("AlertModal");
    intl = require("intl").intl;
    obj3 = { name: project.name };
    intl2 = require("intl").intl;
    intl3 = require("intl").intl;
    showConfirmModal(obj2);
  } else {
    obj = { project, target: removeTarget, action: "delete" };
    openConjureRemoveAppAlertDefault(obj);
  }
}
