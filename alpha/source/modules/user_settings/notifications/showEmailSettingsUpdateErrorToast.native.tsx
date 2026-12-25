// Module ID: 18133
// Function ID: 18134
// Name: showEmailSettingsUpdateErrorToast
// Dependencies: [6115, 1114, 2]
// Exports: default

// Module 18133 (showEmailSettingsUpdateErrorToast)
import intl2 from "intl" /* 1114 */;
import ToastUtils from "ToastUtils" /* 6115 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_settings/notifications/showEmailSettingsUpdateErrorToast.native.tsx");

export default function showEmailSettingsUpdateErrorToast() {
  const presentFailedToast = ToastUtils.presentFailedToast;
  ToastUtils;
  const intl = intl2.intl;
  presentFailedToast(intl.string(intl2.t.F8FvUy));
};
