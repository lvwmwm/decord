// Module ID: 15535
// Function ID: 15536
// Name: presentApplicationWidgetRefreshOutcome
// Dependencies: [15536, 6117, 11444, 6116, 2]
// Exports: default

// Module 15535 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 6116 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6117 */;
import RetryIcon from "RetryIcon" /* 11444 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 15536 */;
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
