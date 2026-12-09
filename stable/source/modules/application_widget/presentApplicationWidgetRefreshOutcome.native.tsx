// Module ID: 14738
// Function ID: 14739
// Name: presentApplicationWidgetRefreshOutcome
// Dependencies: [14739, 5783, 10745, 5782, 2]
// Exports: default

// Module 14738 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 5782 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5783 */;
import RetryIcon from "RetryIcon" /* 10745 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 14739 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/application_widget/presentApplicationWidgetRefreshOutcome.native.tsx");

export default function presentApplicationWidgetRefreshOutcome(arg0) {
  const tmp3 = applicationWidgetRefreshOutcomeDefault(arg0);
  const text = tmp3.text;
  if (tmp3.ok) {
    const obj2 = { text, icon: RetryIcon.RetryIcon };
    const open = tmp(5783).open;
    ToastActionCreatorsDefault;
    open("APPLICATION_WIDGET_REFRESH", obj2);
  } else {
    const obj = ToastUtils;
    obj.presentError(text);
  }
};
