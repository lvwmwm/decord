// Module ID: 14549
// Function ID: 14550
// Name: SurveyIndication
// Dependencies: [6900, 1112, 8879, 5108, 14550, 14551, 2]
// Exports: createSurveyIndication

// Module 14549 (SurveyIndication)
import intl2 from "intl" /* 1112 */;
import PushNotificationConstants from "PushNotificationConstants" /* 6900 */;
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
  const intl = tmp2(1112).intl;
  const formatToParts = intl.formatToParts;
  const obj = { action: "bindUserSurvey", message, notificationType: TOP_MESSAGE_PUSH };
  if (TOP_MESSAGE_PUSH == null) {
    TOP_MESSAGE_PUSH = tmp.TOP_MESSAGE_PUSH;
  }
  const obj2 = { content: formatToParts(GwWhce, { handleMessage: obj }), feedbackIconUrl: getAssetUriForEmbed(tmp8Result) };
  getAssetUriForEmbed = tmp2(8879).getAssetUriForEmbed;
  tmp2(8879);
  const tmp2Result2 = tmp2(5108);
  if (tmp2Result2.isThemeDark(forcedTheme)) {
    tmp8Result = tmp8(14550);
  } else {
    tmp8Result = tmp8(14551);
  }
  return obj2;
}
