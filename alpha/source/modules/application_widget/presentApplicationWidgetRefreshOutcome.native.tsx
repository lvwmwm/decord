// Module ID: 15462
// Function ID: 15463
// Name: presentApplicationWidgetRefreshOutcome
// Dependencies: [15463, 6116, 11441, 6115, 2]
// Exports: default

// Module 15462 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 6115 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6116 */;
import RetryIcon from "RetryIcon" /* 11441 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 15463 */;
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
