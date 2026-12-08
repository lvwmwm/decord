// Module ID: 15006
// Function ID: 15007
// Name: presentApplicationWidgetRefreshOutcome
// Dependencies: [15007, 5902, 10920, 5901, 2]
// Exports: default

// Module 15006 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 5901 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5902 */;
import RetryIcon from "RetryIcon" /* 10920 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 15007 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/application_widget/presentApplicationWidgetRefreshOutcome.native.tsx");

export default function presentApplicationWidgetRefreshOutcome(arg0) {
  const tmp3 = applicationWidgetRefreshOutcomeDefault(arg0);
  const text = tmp3.text;
  if (tmp3.ok) {
    const obj2 = { text, icon: RetryIcon.RetryIcon };
    const open = tmp(5902).open;
    ToastActionCreatorsDefault;
    open("APPLICATION_WIDGET_REFRESH", obj2);
  } else {
    const obj = ToastUtils;
    obj.presentError(text);
  }
};
