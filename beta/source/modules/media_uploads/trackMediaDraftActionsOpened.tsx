// Module ID: 11914
// Function ID: 11915
// Name: trackMediaDraftActionsOpened
// Dependencies: [1071, 1259, 2]
// Exports: trackMediaDraftActionsOpened

// Module 11914 (trackMediaDraftActionsOpened)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/media_uploads/trackMediaDraftActionsOpened.tsx");

export const MediaDraftActionsSource = { DRAFT_ATTACHMENT: "draft_attachment", MEDIA_KEYBOARD: "media_keyboard", APPLICATION_COMMAND: "application_command" };
export function trackMediaDraftActionsOpened(upload, source, analyticsLocation) {
  let mimeType;
  const track = AnalyticsUtilsDefault.track;
  const MEDIA_DRAFT_ACTIONS_OPENED = AnalyticEvents.MEDIA_DRAFT_ACTIONS_OPENED;
  AnalyticsUtilsDefault;
  if ("" !== upload.mimeType) {
    mimeType = upload.mimeType;
  }
  const obj = { mime_type: mimeType, source, location: analyticsLocation };
  track(MEDIA_DRAFT_ACTIONS_OPENED, obj);
}
