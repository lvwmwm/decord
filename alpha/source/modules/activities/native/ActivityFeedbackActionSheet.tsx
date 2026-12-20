// Module ID: 20608
// Function ID: 20609
// Name: ActivityFeedbackActionSheet
// Dependencies: [19, 2152, 1071, 12365, 21, 1259, 20609, 12386, 1114, 12368, 6017, 20610, 2]
// Exports: default

// Module 20608 (ActivityFeedbackActionSheet)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import Constants2 from "Constants" /* 2152 */;
import ToastUtils from "ToastUtils" /* 6017 */;
import Constants3 from "Constants" /* 12365 */;
import FeedbackUtils from "FeedbackUtils" /* 12368 */;
import FeedbackActionSheetDefault from "FeedbackActionSheet" /* 12386 */;
import getActivityReportOptionsDefault from "getActivityReportOptions" /* 20609 */;
import trackActivityProblemDefault from "trackActivityProblem" /* 20610 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const ActivityFeedbackReasons = Constants2.ActivityFeedbackReasons;
const AnalyticEvents = Constants.AnalyticEvents;
const FeedbackType = Constants3.FeedbackType;
const jsx = Fragment.jsx;
const items = [, , ];
({ OTHER: arr[0], ADS: arr[1], NOT_FUN: arr[2] } = ActivityFeedbackReasons);
const result = size.fileFinishedImporting("modules/activities/native/ActivityFeedbackActionSheet.tsx");

export default function ActivityFeedbackActionSheet(activityApplication) {
  let analyticsData;
  let channel;
  let embeddedActivityLocation;
  activityApplication = activityApplication.activityApplication;
  ({ channel: importDefault, embeddedActivityLocation: dependencyMap, analyticsData: ActivityFeedbackReasons } = activityApplication);
  const embeddedActivityConfig = activityApplication.embeddedActivityConfig;
  let prop;
  if (embeddedActivityConfig != null) {
    prop = embeddedActivityConfig.displays_advertisements;
  }
  const tmp2 = getActivityReportOptionsDefault(true, true === prop);
  FeedbackActionSheetDefault;
  const intl = activityApplication(1114).intl;
  let obj2 = { applicationName: activityApplication.name };
  const intl2 = activityApplication(1114).intl;
  const intl3 = activityApplication(1114).intl;
  return <tmp3 headerLabel={intl.formatToPlainString(activityApplication(1114).t.QXYwoD, obj2)} showHeaderCloseButton ratingsBodyLabel={intl2.string(activityApplication(1114).t["9hk2KF"])} reasonsHeaderLabel={intl3.string(activityApplication(1114).t.g1q5fr)} reasons={tmp2} feedbackReasons={items} otherKey={ActivityFeedbackReasons.OTHER} trackOpen={function trackOpen() {
    const obj = AnalyticsUtilsDefault;
    const obj2 = { type: "Activity Feedback Sheet", application_id: activityApplication.id, application_name: activityApplication.name, game_id: activityApplication.id, source: "Activity End" };
    obj.track(AnalyticEvents.OPEN_POPOUT, obj2);
  }} trackReport={function trackReport(dontShowAgain) {
    let feedback;
    let rating;
    let reason;
    ({ rating, reason, feedback } = dontShowAgain);
    let value = null;
    dontShowAgain = dontShowAgain.dontShowAgain;
    if (null != reason) {
      value = reason.value;
    }
    if (dontShowAgain) {
      const obj2 = { application_id: activityApplication.id, rating };
      const obj = AnalyticsUtilsDefault;
      obj.track(AnalyticEvents.ACTIVITY_REPORT_DONT_SHOW, obj2);
      const obj4 = { feedbackType: FeedbackType.ACTIVITY, location: "ActivityFeedbackActionSheet" };
      const obj3 = FeedbackUtils;
      obj3.processOptOut(obj4);
    }
    if (null != rating) {
      const obj5 = ToastUtils;
      obj5.presentFeedbackSent();
      const obj6 = { problem: value, channel: importDefault, embeddedActivityLocation: dependencyMap, feedback, activityApplication, analyticsData: ActivityFeedbackReasons, location: "Activity End", rating };
      const tmp16 = trackActivityProblemDefault;
      if (feedback == null) {
        feedback = "";
      }
      tmp16(obj6);
    }
  }} />;
};
