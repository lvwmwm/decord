// Module ID: 10845
// Function ID: 10846
// Name: openConjureDevicePermissionPrompt
// Dependencies: [5688, 10844, 1113, 4381, 2]
// Exports: default

// Module 10845 (openConjureDevicePermissionPrompt)
import intl3 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import AlertModal from "AlertModal" /* 5688 */;
import conjureDevicePermissions from "conjureDevicePermissions" /* 10844 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/device_permissions/openConjureDevicePermissionPrompt.native.tsx");

export default function _default(arg0) {
  ({ appName: require, permissions: importDefault } = arg0);
  const promise = new Promise((arg0) => {
    let intl;
    let intl2;
    let mapped;
    let obj2;
    let closure_0 = arg0;
    const obj = {
      key: "conjure-device-permission",
      title: obj2.getConjureDevicePermissionPromptTitle(require),
      content: mapped.join("\n"),
      confirmText: intl.string(_modDef4381.xbsXd9),
      cancelText: intl2.string(_modDef4381.rDyl56),
      variant: "primary",
      onConfirm() {
        return closure_0(true);
      },
      onCancel() {
        return closure_0(false);
      },
      onCloseCallback() {
        return closure_0(null);
      },
      dismissable: false
    };
    const showConfirmModal = AlertModal.showConfirmModal;
    AlertModal;
    obj2 = conjureDevicePermissions;
    mapped = importDefault.map(conjureDevicePermissions.getConjureDevicePermissionLabel);
    intl = intl3.intl;
    intl2 = intl3.intl;
    showConfirmModal(obj);
  });
  return promise;
};
