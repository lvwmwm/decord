// Module ID: 10186
// Function ID: 10187
// Name: MediaDraftAnalytics
// Dependencies: [1071, 1259, 2]
// Exports: trackMediaDraftEdited, trackMediaDraftUpdate

// Module 10186 (MediaDraftAnalytics)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/media_uploads/MediaDraftAnalytics.tsx");

export function trackMediaDraftEdited(arg0, analyticsLocation) {
  const obj = { location: analyticsLocation };
  const track = AnalyticsUtilsDefault.track;
  const MEDIA_DRAFT_EDITED = AnalyticEvents.MEDIA_DRAFT_EDITED;
  AnalyticsUtilsDefault;
  const merged = Object.assign(arg0);
  track(MEDIA_DRAFT_EDITED, obj);
}
export function trackMediaDraftUpdate(memo, spoiler2, SHARE_SHEET) {
  let mimeType;
  let tmp2;
  let spoiler;
  if (null != spoiler2.spoiler) {
    if (spoiler2.spoiler !== memo.spoiler) {
      spoiler = spoiler2.spoiler;
    }
  }
  const obj = { spoilered: spoiler, has_alt_text: tmp2 };
  tmp2 = undefined;
  if (null != spoiler2.description) {
    if (spoiler2.description !== memo.description) {
      const str = spoiler2.description;
      tmp2 = str.trim().length > 0;
    }
  }
  const tmp3 = null == obj.spoilered && null == obj.has_alt_text;
  if (!tmp3) {
    const obj2 = { mime_type: mimeType };
    const merged = Object.assign(obj);
    mimeType = undefined;
    if ("" !== memo.mimeType) {
      mimeType = memo.mimeType;
    }
    const obj3 = { location: SHARE_SHEET };
    const track = AnalyticsUtilsDefault.track;
    const MEDIA_DRAFT_EDITED = AnalyticEvents.MEDIA_DRAFT_EDITED;
    AnalyticsUtilsDefault;
    const merged1 = Object.assign(obj2);
    track(MEDIA_DRAFT_EDITED, obj3);
  }
}
