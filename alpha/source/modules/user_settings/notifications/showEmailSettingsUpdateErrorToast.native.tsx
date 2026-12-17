// Module ID: 17820
// Function ID: 17821
// Name: showEmailSettingsUpdateErrorToast
// Dependencies: [6036, 1114, 2]
// Exports: default

// Module 17820 (showEmailSettingsUpdateErrorToast)
import intl2 from "intl" /* 1114 */;
import ToastUtils from "ToastUtils" /* 6036 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_settings/notifications/showEmailSettingsUpdateErrorToast.native.tsx");

export default function showEmailSettingsUpdateErrorToast() {
  const presentFailedToast = ToastUtils.presentFailedToast;
  ToastUtils;
  const intl = intl2.intl;
  presentFailedToast(intl.string(intl2.t.F8FvUy));
};
