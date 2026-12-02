// Module ID: 14737
// Function ID: 14738
// Name: presentApplicationWidgetRefreshOutcome
// Dependencies: [14738, 5783, 10744, 5782, 2]
// Exports: default

// Module 14737 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 5782 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5783 */;
import RetryIcon from "RetryIcon" /* 10744 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 14738 */;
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
