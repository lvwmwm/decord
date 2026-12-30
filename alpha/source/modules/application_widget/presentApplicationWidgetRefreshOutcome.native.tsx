// Module ID: 15610
// Function ID: 15611
// Name: presentApplicationWidgetRefreshOutcome
// Dependencies: [15611, 6117, 11462, 6116, 2]
// Exports: default

// Module 15610 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 6116 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6117 */;
import RetryIcon from "RetryIcon" /* 11462 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 15611 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/application_widget/presentApplicationWidgetRefreshOutcome.native.tsx");

export default function presentApplicationWidgetRefreshOutcome(arg0) {
  const tmp3 = applicationWidgetRefreshOutcomeDefault(arg0);
  const text = tmp3.text;
  if (tmp3.ok) {
    const obj2 = { text, icon: RetryIcon.RetryIcon };
    const open = tmp(6117).open;
    ToastActionCreatorsDefault;
    open("APPLICATION_WIDGET_REFRESH", obj2);
  } else {
    const obj = ToastUtils;
    obj.presentError(text);
  }
};
