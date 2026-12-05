// Module ID: 14949
// Function ID: 14950
// Name: presentApplicationWidgetRefreshOutcome
// Dependencies: [14950, 5898, 10874, 5897, 2]
// Exports: default

// Module 14949 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 5897 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5898 */;
import RetryIcon from "RetryIcon" /* 10874 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 14950 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/application_widget/presentApplicationWidgetRefreshOutcome.native.tsx");

export default function presentApplicationWidgetRefreshOutcome(arg0) {
  const tmp3 = applicationWidgetRefreshOutcomeDefault(arg0);
  const text = tmp3.text;
  if (tmp3.ok) {
    const obj2 = { text, icon: RetryIcon.RetryIcon };
    const open = tmp(5898).open;
    ToastActionCreatorsDefault;
    open("APPLICATION_WIDGET_REFRESH", obj2);
  } else {
    const obj = ToastUtils;
    obj.presentError(text);
  }
};
