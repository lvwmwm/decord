// Module ID: 15473
// Function ID: 15474
// Name: presentApplicationWidgetRefreshOutcome
// Dependencies: [15474, 6116, 11444, 6115, 2]
// Exports: default

// Module 15473 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 6115 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6116 */;
import RetryIcon from "RetryIcon" /* 11444 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 15474 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/application_widget/presentApplicationWidgetRefreshOutcome.native.tsx");

export default function presentApplicationWidgetRefreshOutcome(arg0) {
  const tmp3 = applicationWidgetRefreshOutcomeDefault(arg0);
  const text = tmp3.text;
  if (tmp3.ok) {
    const obj2 = { text, icon: RetryIcon.RetryIcon };
    const open = tmp(6116).open;
    ToastActionCreatorsDefault;
    open("APPLICATION_WIDGET_REFRESH", obj2);
  } else {
    const obj = ToastUtils;
    obj.presentError(text);
  }
};
