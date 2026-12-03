// Module ID: 14813
// Function ID: 14814
// Name: presentApplicationWidgetRefreshOutcome
// Dependencies: [14814, 5861, 10757, 5860, 2]
// Exports: default

// Module 14813 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 5860 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5861 */;
import RetryIcon from "RetryIcon" /* 10757 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 14814 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/application_widget/presentApplicationWidgetRefreshOutcome.native.tsx");

export default function presentApplicationWidgetRefreshOutcome(arg0) {
  const tmp3 = applicationWidgetRefreshOutcomeDefault(arg0);
  const text = tmp3.text;
  if (tmp3.ok) {
    const obj2 = { text, icon: RetryIcon.RetryIcon };
    const open = tmp(5861).open;
    ToastActionCreatorsDefault;
    open("APPLICATION_WIDGET_REFRESH", obj2);
  } else {
    const obj = ToastUtils;
    obj.presentError(text);
  }
};
