// Module ID: 19465
// Function ID: 19466
// Name: confirmManagedCopyEdit
// Dependencies: [5772, 1114, 4454, 2]
// Exports: default

// Module 19465 (confirmManagedCopyEdit)
import intl5 from "intl" /* 1114 */;
import _modDef4454 from "module_4454" /* 4454 */;
import AlertModal from "AlertModal" /* 5772 */;
import size from "module_2" /* 2 */;

let c3 = false;
const result = size.fileFinishedImporting("modules/conjure/managed_copy/native/confirmManagedCopyEdit.tsx");

export default function confirmManagedCopyEdit(onConfirm) {
  let intl;
  let intl2;
  let intl3;
  let intl4;
  const tmp = c3;
  if (!tmp) {
    c3 = true;
    const obj = {
      key: "conjure-managed-copy-edit-confirm",
      title: intl.string(_modDef4454["5+rrdk"]),
      content: intl2.string(_modDef4454.vroUpo),
      confirmText: intl3.string(_modDef4454.m6iDSK),
      cancelText: intl4.string(intl5.t["ETE/oC"]),
      variant: "primary",
      onConfirm,
      onCloseCallback() {
          c3 = false;
        }
    };
    const showConfirmModal = AlertModal.showConfirmModal;
    AlertModal;
    intl = intl5.intl;
    intl2 = intl5.intl;
    intl3 = intl5.intl;
    intl4 = intl5.intl;
    showConfirmModal(obj);
  }
};
