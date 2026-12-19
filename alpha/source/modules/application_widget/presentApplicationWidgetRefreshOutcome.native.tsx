// Module ID: 15336
// Function ID: 15337
// Name: presentApplicationWidgetRefreshOutcome
// Dependencies: [15337, 6018, 11282, 6017, 2]
// Exports: default

// Module 15336 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 6017 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6018 */;
import RetryIcon from "RetryIcon" /* 11282 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 15337 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/application_widget/presentApplicationWidgetRefreshOutcome.native.tsx");

export default function presentApplicationWidgetRefreshOutcome(arg0) {
  const tmp3 = applicationWidgetRefreshOutcomeDefault(arg0);
  const text = tmp3.text;
  if (tmp3.ok) {
    const obj2 = { text, icon: RetryIcon.RetryIcon };
    const open = tmp(6018).open;
    ToastActionCreatorsDefault;
    open("APPLICATION_WIDGET_REFRESH", obj2);
  } else {
    const obj = ToastUtils;
    obj.presentError(text);
  }
};
