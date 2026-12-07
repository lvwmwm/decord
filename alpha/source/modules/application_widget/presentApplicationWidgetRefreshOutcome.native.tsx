// Module ID: 14993
// Function ID: 14994
// Name: presentApplicationWidgetRefreshOutcome
// Dependencies: [14994, 5899, 10910, 5898, 2]
// Exports: default

// Module 14993 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 5898 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5899 */;
import RetryIcon from "RetryIcon" /* 10910 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 14994 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/application_widget/presentApplicationWidgetRefreshOutcome.native.tsx");

export default function presentApplicationWidgetRefreshOutcome(arg0) {
  const tmp3 = applicationWidgetRefreshOutcomeDefault(arg0);
  const text = tmp3.text;
  if (tmp3.ok) {
    const obj2 = { text, icon: RetryIcon.RetryIcon };
    const open = tmp(5899).open;
    ToastActionCreatorsDefault;
    open("APPLICATION_WIDGET_REFRESH", obj2);
  } else {
    const obj = ToastUtils;
    obj.presentError(text);
  }
};
