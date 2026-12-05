// Module ID: 14885
// Function ID: 14886
// Name: presentApplicationWidgetRefreshOutcome
// Dependencies: [14886, 5925, 10824, 5924, 2]
// Exports: default

// Module 14885 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 5924 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5925 */;
import RetryIcon from "RetryIcon" /* 10824 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 14886 */;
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
