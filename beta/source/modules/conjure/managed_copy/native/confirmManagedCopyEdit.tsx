// Module ID: 19631
// Function ID: 19632
// Name: confirmManagedCopyEdit
// Dependencies: [5849, 1114, 4497, 2]
// Exports: default

// Module 19631 (confirmManagedCopyEdit)
import intl5 from "intl" /* 1114 */;
import _modDef4497 from "module_4497" /* 4497 */;
import AlertModal from "AlertModal" /* 5849 */;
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
      title: intl.string(_modDef4497["5+rrdk"]),
      content: intl2.string(_modDef4497.vroUpo),
      confirmText: intl3.string(_modDef4497.m6iDSK),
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
