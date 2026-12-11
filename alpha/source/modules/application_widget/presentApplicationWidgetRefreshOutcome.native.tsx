// Module ID: 15075
// Function ID: 15076
// Name: presentApplicationWidgetRefreshOutcome
// Dependencies: [15076, 5950, 10975, 5949, 2]
// Exports: default

// Module 15075 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 5949 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5950 */;
import RetryIcon from "RetryIcon" /* 10975 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 15076 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/application_widget/presentApplicationWidgetRefreshOutcome.native.tsx");

export default function presentApplicationWidgetRefreshOutcome(arg0) {
  const tmp3 = applicationWidgetRefreshOutcomeDefault(arg0);
  const text = tmp3.text;
  if (tmp3.ok) {
    const obj2 = { text, icon: RetryIcon.RetryIcon };
    const open = tmp(5950).open;
    ToastActionCreatorsDefault;
    open("APPLICATION_WIDGET_REFRESH", obj2);
  } else {
    const obj = ToastUtils;
    obj.presentError(text);
  }
};
