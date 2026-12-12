// Module ID: 15109
// Function ID: 15110
// Name: presentApplicationWidgetRefreshOutcome
// Dependencies: [15110, 5953, 10999, 5952, 2]
// Exports: default

// Module 15109 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 5952 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5953 */;
import RetryIcon from "RetryIcon" /* 10999 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 15110 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/application_widget/presentApplicationWidgetRefreshOutcome.native.tsx");

export default function presentApplicationWidgetRefreshOutcome(arg0) {
  const tmp3 = applicationWidgetRefreshOutcomeDefault(arg0);
  const text = tmp3.text;
  if (tmp3.ok) {
    const obj2 = { text, icon: RetryIcon.RetryIcon };
    const open = tmp(5953).open;
    ToastActionCreatorsDefault;
    open("APPLICATION_WIDGET_REFRESH", obj2);
  } else {
    const obj = ToastUtils;
    obj.presentError(text);
  }
};
