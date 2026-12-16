// Module ID: 14995
// Function ID: 14996
// Name: presentApplicationWidgetRefreshOutcome
// Dependencies: [14996, 5901, 10912, 5900, 2]
// Exports: default

// Module 14995 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 5900 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5901 */;
import RetryIcon from "RetryIcon" /* 10912 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 14996 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/application_widget/presentApplicationWidgetRefreshOutcome.native.tsx");

export default function presentApplicationWidgetRefreshOutcome(arg0) {
  const tmp3 = applicationWidgetRefreshOutcomeDefault(arg0);
  const text = tmp3.text;
  if (tmp3.ok) {
    const obj2 = { text, icon: RetryIcon.RetryIcon };
    const open = tmp(5901).open;
    ToastActionCreatorsDefault;
    open("APPLICATION_WIDGET_REFRESH", obj2);
  } else {
    const obj = ToastUtils;
    obj.presentError(text);
  }
};
