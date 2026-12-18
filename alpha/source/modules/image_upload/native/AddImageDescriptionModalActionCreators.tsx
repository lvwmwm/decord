// Module ID: 11637
// Function ID: 11638
// Name: AddImageDescriptionModalActionCreators
// Dependencies: [5, 5903, 5764, 11638, 2127, 2]
// Exports: openImageDescriptionModal

// Module 11637 (AddImageDescriptionModalActionCreators)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

const ADD_IMAGE_DESCRIPTION_MODAL_KEY = "ADD_IMAGE_DESCRIPTION_MODAL_KEY";
const result = size.fileFinishedImporting("modules/image_upload/native/AddImageDescriptionModalActionCreators.tsx");

export function openImageDescriptionModal(onSave) {
  onSave = onSave.onSave;
  const merged = Object.assign(onSave, Object.assign({ onSave: 0 }));
  let obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const pushLazy = ModalActionCreatorsDefault.pushLazy;
  const obj2 = {
    onSave(arg0) {
      onSave(arg0);
      const obj = ModalActionCreatorsDefault;
      obj.popWithKey(ADD_IMAGE_DESCRIPTION_MODAL_KEY);
    }
  };
  const tmp4 = _asyncToGenerator(async () => {
    let c1;
    let v3;
    await c0(paths[4])(paths[3], paths.paths);
    return arg1.ImageDescriptionModal;
  });
  const merged1 = Object.assign(merged);
  pushLazy(tmp4, obj2, ADD_IMAGE_DESCRIPTION_MODAL_KEY);
}
