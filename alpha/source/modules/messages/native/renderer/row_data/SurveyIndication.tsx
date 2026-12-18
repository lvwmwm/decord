// Module ID: 15070
// Function ID: 15071
// Name: SurveyIndication
// Dependencies: [6007, 1114, 8548, 5334, 15071, 15072, 2]
// Exports: createSurveyIndication

// Module 15070 (SurveyIndication)
import intl2 from "intl" /* 1114 */;
import PushNotificationConstants from "PushNotificationConstants" /* 6007 */;
import size from "module_2" /* 2 */;

const NotificationTypes = PushNotificationConstants.NotificationTypes;
const result = size.fileFinishedImporting("modules/messages/native/renderer/row_data/SurveyIndication.tsx");

export function createSurveyIndication(message, forcedTheme, pushFeedbackType) {
  let GwWhce;
  let getAssetUriForEmbed;
  let tmp2;
  let tmp8Result;
  let TOP_MESSAGE_PUSH = pushFeedbackType;
  const tmp = NotificationTypes;
  if (pushFeedbackType === NotificationTypes.TOP_MESSAGE_PUSH) {
    GwWhce = intl2.t.GwWhce;
    tmp2 = require;
  } else {
    tmp2 = require;
    GwWhce = intl2.t["46+Iqc"];
  }
  const intl = tmp2(1114).intl;
  const formatToParts = intl.formatToParts;
  const obj = { action: "bindUserSurvey", message, notificationType: TOP_MESSAGE_PUSH };
  if (TOP_MESSAGE_PUSH == null) {
    TOP_MESSAGE_PUSH = tmp.TOP_MESSAGE_PUSH;
  }
  const obj2 = { content: formatToParts(GwWhce, { handleMessage: obj }), feedbackIconUrl: getAssetUriForEmbed(tmp8Result) };
  getAssetUriForEmbed = tmp2(8548).getAssetUriForEmbed;
  tmp2(8548);
  const tmp2Result2 = tmp2(5334);
  if (tmp2Result2.isThemeDark(forcedTheme)) {
    tmp8Result = tmp8(15071);
  } else {
    tmp8Result = tmp8(15072);
  }
  return obj2;
}
