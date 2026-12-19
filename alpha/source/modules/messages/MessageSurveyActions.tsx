// Module ID: 15528
// Function ID: 15529
// Name: MessageSurveyActions
// Dependencies: [5679, 5666, 2]
// Exports: fireMessageSendSurvey

// Module 15528 (MessageSurveyActions)
import SurveyActionTypes from "SurveyActionTypes" /* 5679 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/MessageSurveyActions.tsx");

export function fireMessageSendSurvey(hasClipUpload) {
  let EMOJI_MESSAGE_SENT;
  let tmp3;
  if (hasClipUpload.hasClipUpload) {
    EMOJI_MESSAGE_SENT = SurveyActionTypes.SurveyActionTypes.CLIP_SHARED;
    tmp3 = require;
  } else if (tmp) {
    EMOJI_MESSAGE_SENT = SurveyActionTypes.SurveyActionTypes.GIF_MESSAGE_SENT;
    tmp3 = require;
  } else if (tmp2) {
    EMOJI_MESSAGE_SENT = SurveyActionTypes.SurveyActionTypes.STICKER_MESSAGE_SENT;
    tmp3 = require;
  } else if (arr.length > 0) {
    EMOJI_MESSAGE_SENT = SurveyActionTypes.SurveyActionTypes.MESSAGE_ATTACHMENT_SENT;
    tmp3 = require;
  } else if (arr2.length > 0) {
    tmp3 = require;
    EMOJI_MESSAGE_SENT = SurveyActionTypes.SurveyActionTypes.EMOJI_MESSAGE_SENT;
  }
  const tmp3Result = tmp3(5666);
  tmp3Result.fireSurveyAction(EMOJI_MESSAGE_SENT);
}
