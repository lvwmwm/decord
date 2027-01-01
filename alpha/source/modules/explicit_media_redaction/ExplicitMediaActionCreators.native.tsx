// Module ID: 13281
// Function ID: 13282
// Name: ExplicitMediaActionCreators
// Dependencies: [8847, 6729, 8852, 5834, 1114, 13282, 13283, 5835, 13284, 2128, 2]
// Exports: handleSenderFalsePositiveFlow

// Module 13281 (ExplicitMediaActionCreators)
import intl4 from "intl" /* 1114 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5834 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import ExplicitMediaRedactionConstants from "ExplicitMediaRedactionConstants" /* 6729 */;
import ExplicitMediaRedactionUtils from "ExplicitMediaRedactionUtils" /* 8852 */;
import ExplicitMediaFalsePositiveActionCreatorsDefault from "ExplicitMediaFalsePositiveActionCreators" /* 13282 */;
import PerUploadSensitiveMediaFeedbackExperiment from "PerUploadSensitiveMediaFeedbackExperiment" /* 13283 */;
import ExplicitMediaStore from "ExplicitMediaStore" /* 8847 */;
import size from "module_2" /* 2 */;

let closure_4 = ExplicitMediaRedactionConstants.EXPLICIT_MEDIA_SENDER_FALSE_POSITIVE_ACTION_SHEET_KEY;
let result = size.fileFinishedImporting("modules/explicit_media_redaction/ExplicitMediaActionCreators.native.tsx");

export function handleSenderFalsePositiveFlow(channelId, messageId) {
  let intl;
  let intl2;
  let intl3;
  const obj = ExplicitMediaRedactionUtils;
  const obj2 = { action: ExplicitMediaRedactionUtils.TrackMediaRedactionActionType.EXPLICIT_MEDIA_SENDER_FALSE_POSITIVE_BUTTON_CLICKED, messageId, channelId };
  const result = obj.trackMediaRedactionAction(obj2);
  const obj3 = ExplicitMediaStore;
  const tmp2 = dependencyMap;
  if (ExplicitMediaStore.canSubmitFpReport(messageId)) {
    const tmpResult = PerUploadSensitiveMediaFeedbackExperiment;
    const result1 = tmpResult.shouldRequirePerUploadSelection(obj3.getFpMessageInfo(messageId).attachments.length);
    const obj4 = { channelId, messageId, requiresSelection: result1 };
    const obj7 = ActionSheetActionCreatorsDefault;
    obj7.openLazy(asyncRequire(13284, tmp2.paths), closure_4, obj4);
  } else {
    const obj6 = { title: intl.string(intl4.t["iS/eFN"]), body: intl2.string(intl4.t.YrjcgR), confirmText: intl3.string(intl4.t.BddRzS) };
    const show = actions_AlertActionCreatorsDefault.show;
    actions_AlertActionCreatorsDefault;
    intl = tmp(1114).intl;
    intl2 = tmp(1114).intl;
    intl3 = tmp(1114).intl;
    show(obj6);
    const obj5 = ExplicitMediaFalsePositiveActionCreatorsDefault;
    const result2 = obj5.disableFalsePositiveButton(channelId, messageId);
  }
}
