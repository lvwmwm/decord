// Module ID: 15123
// Function ID: 15124
// Name: showAppChannelReportErrorToast
// Dependencies: [6113, 1114, 2]
// Exports: default

// Module 15123 (showAppChannelReportErrorToast)
import intl2 from "intl" /* 1114 */;
import ToastUtils from "ToastUtils" /* 6113 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/showAppChannelReportErrorToast.native.tsx");

export default function showAppChannelReportErrorToast() {
  const presentFailedToast = ToastUtils.presentFailedToast;
  ToastUtils;
  const intl = intl2.intl;
  presentFailedToast(intl.string(intl2.t.F8FvUy));
};
