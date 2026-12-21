// Module ID: 11834
// Function ID: 11835
// Name: AddImageDescriptionModalActionCreators
// Dependencies: [5, 5875, 5736, 11835, 2127, 2]
// Exports: openImageDescriptionModal

// Module 11834 (AddImageDescriptionModalActionCreators)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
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
