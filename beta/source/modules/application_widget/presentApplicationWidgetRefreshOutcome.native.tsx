// Module ID: 14679
// Function ID: 14680
// Name: presentApplicationWidgetRefreshOutcome
// Dependencies: [14680, 5726, 10687, 5725, 2]
// Exports: default

// Module 14679 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 5725 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5726 */;
import RetryIcon from "RetryIcon" /* 10687 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 14680 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/application_widget/presentApplicationWidgetRefreshOutcome.native.tsx");

export default function presentApplicationWidgetRefreshOutcome(arg0) {
  const tmp3 = applicationWidgetRefreshOutcomeDefault(arg0);
  const text = tmp3.text;
  if (tmp3.ok) {
    const obj2 = { text, icon: RetryIcon.RetryIcon };
    const open = tmp(5726).open;
    ToastActionCreatorsDefault;
    open("APPLICATION_WIDGET_REFRESH", obj2);
  } else {
    const obj = ToastUtils;
    obj.presentError(text);
  }
};
