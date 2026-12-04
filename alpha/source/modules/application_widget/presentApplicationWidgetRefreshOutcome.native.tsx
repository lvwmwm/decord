// Module ID: 14883
// Function ID: 14884
// Name: presentApplicationWidgetRefreshOutcome
// Dependencies: [14884, 5925, 10823, 5924, 2]
// Exports: default

// Module 14883 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 5924 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5925 */;
import RetryIcon from "RetryIcon" /* 10823 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 14884 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/application_widget/presentApplicationWidgetRefreshOutcome.native.tsx");

export default function presentApplicationWidgetRefreshOutcome(arg0) {
  const tmp3 = applicationWidgetRefreshOutcomeDefault(arg0);
  const text = tmp3.text;
  if (tmp3.ok) {
    const obj2 = { text, icon: RetryIcon.RetryIcon };
    const open = tmp(5925).open;
    ToastActionCreatorsDefault;
    open("APPLICATION_WIDGET_REFRESH", obj2);
  } else {
    const obj = ToastUtils;
    obj.presentError(text);
  }
};
