// Module ID: 15273
// Function ID: 15274
// Name: presentApplicationWidgetRefreshOutcome
// Dependencies: [15274, 6046, 11116, 6045, 2]
// Exports: default

// Module 15273 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 6045 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6046 */;
import RetryIcon from "RetryIcon" /* 11116 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 15274 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/application_widget/presentApplicationWidgetRefreshOutcome.native.tsx");

export default function presentApplicationWidgetRefreshOutcome(arg0) {
  const tmp3 = applicationWidgetRefreshOutcomeDefault(arg0);
  const text = tmp3.text;
  if (tmp3.ok) {
    const obj2 = { text, icon: RetryIcon.RetryIcon };
    const open = tmp(6046).open;
    ToastActionCreatorsDefault;
    open("APPLICATION_WIDGET_REFRESH", obj2);
  } else {
    const obj = ToastUtils;
    obj.presentError(text);
  }
};
