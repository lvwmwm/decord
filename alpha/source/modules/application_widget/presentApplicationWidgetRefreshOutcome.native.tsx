// Module ID: 15244
// Function ID: 15245
// Name: presentApplicationWidgetRefreshOutcome
// Dependencies: [15245, 6037, 11095, 6036, 2]
// Exports: default

// Module 15244 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 6036 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6037 */;
import RetryIcon from "RetryIcon" /* 11095 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 15245 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/application_widget/presentApplicationWidgetRefreshOutcome.native.tsx");

export default function presentApplicationWidgetRefreshOutcome(arg0) {
  const tmp3 = applicationWidgetRefreshOutcomeDefault(arg0);
  const text = tmp3.text;
  if (tmp3.ok) {
    const obj2 = { text, icon: RetryIcon.RetryIcon };
    const open = tmp(6037).open;
    ToastActionCreatorsDefault;
    open("APPLICATION_WIDGET_REFRESH", obj2);
  } else {
    const obj = ToastUtils;
    obj.presentError(text);
  }
};
