// Module ID: 20793
// Function ID: 20794
// Name: JankSessionManager
// Dependencies: [6236, 1071, 3, 7785, 18755, 1358, 18749, 20794, 18756, 20795, 1272, 9955, 2]

// Module 20793 (JankSessionManager)
import LoggerDefault from "Logger" /* 3 */;
import scienceBatches from "scienceBatches" /* 1272 */;
import clientLaunchId from "clientLaunchId" /* 1358 */;
import isJankScreenReportingEnabled from "isJankScreenReportingEnabled" /* 18749 */;
import react_nativeDefault from "react-native" /* 18755 */;
import JankNavigationReporterDefault from "JankNavigationReporter" /* 20794 */;
import attachJankPanelReportersDefault from "attachJankPanelReporters" /* 20795 */;
import AnalyticsTrackingStore from "stores/AnalyticsTrackingStore" /* 6236 */;
import Constants from "Constants" /* 1071 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7785 */;
import size from "module_2" /* 2 */;

let screens;

let closure_4;
let hasOwnProperty;
let tmp;
const getJankSurfaceName = tmp(18756);
({ AnalyticEvents: closure_4, AppStates: hasOwnProperty } = Constants);
let closure_6 = new LoggerDefault("JankSessionManager");
const tmp3 = new LoggerDefault("JankSessionManager");
class JankSessionManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    applyArgumentsResult._isDelivering = false;
    applyArgumentsResult._hasConnected = false;
    applyArgumentsResult.actions = {
      APP_STATE_UPDATE(arg0) {
        applyArgumentsResult.handleAppStateUpdate(arg0);
      },
      CONNECTION_OPEN_SUPPLEMENTAL() {
        applyArgumentsResult._hasConnected = true;
        const result = applyArgumentsResult.deliverPendingSessions();
      }
    };
    return applyArgumentsResult;
  }
  _initialize() {
    const obj = react_nativeDefault;
    obj.hydrateLaunchId(clientLaunchId.clientLaunchId);
    const result = this.attachScreenReporters();
  }
  handleAppStateUpdate(state) {
    const self = this;
    const tmp = state.state === hasOwnProperty.ACTIVE && self._hasConnected;
    if (tmp) {
      const result = self.deliverPendingSessions();
    }
  }
  attachScreenReporters() {
    const obj = isJankScreenReportingEnabled;
    if (obj.isJankScreenReportingEnabled()) {
      const obj2 = JankNavigationReporterDefault;
      obj2.attach();
      const tmpResult = getJankSurfaceName;
      const result = tmpResult.attachJankActionSheetReporter();
      attachJankPanelReportersDefault();
    }
  }
  deliverPendingSessions() {
    let logger;
    const self = this;
    if (!this._isDelivering) {
      let obj = self(18755);
      tmp._isDelivering = true;
      const pendingReports = obj.getPendingReports();
      const nextPromise = pendingReports.then((result) => {
        if (0 !== result.length) {
          obj = scienceBatches;
          return obj.submitScienceEventGroups(result, (screens) => {
            let obj4;
            let closure_0 = screens;
            obj = { type: constants.ANDROID_JANK_SESSION, properties: obj4 };
            obj4 = {};
            const submitEventsImmediately = closure_3.submitEventsImmediately;
            let obj3 = closure_0(closure_2[11]);
            let merged = Object.assign(obj3.getDeviceMetadata());
            ({ schemaVersion: obj2.schema_version, sessionId: obj2.jank_session_id, appVersionCode: obj2.captured_app_version_code, releaseChannel: obj2.captured_release_channel, sessionStartMs: obj2.session_start_ms, totalFrameCount: obj2.total_frame_count, jankFrameCount: obj2.jank_frame_count, totalFrameTimeMs: obj2.total_frame_time_ms, jankFrameTimeMs: obj2.jank_frame_time_ms, screensOverCap: obj2.screens_over_cap } = screens);
            const items = [obj];
            screens = screens.screens;
            if (screens == null) {
              screens = [];
            }
            HermesBuiltin.arraySpread(items, screens.map((item) => {
              let obj4;
              obj = { type: constants.ANDROID_JANK_SCREEN, properties: obj4 };
              obj4 = {};
              const obj3 = closure_2_0(closure_2_2[11]);
              const merged = Object.assign(obj3.getDeviceMetadata());
              ({ schemaVersion: obj2.schema_version, sessionId: obj2.jank_session_id, appVersionCode: obj2.captured_app_version_code, sessionStartMs: obj2.session_start_ms } = screens);
              ({ screen: obj2.screen, transitionFrameCount: obj2.transition_frame_count, transitionJankFrameCount: obj2.transition_jank_frame_count, transitionJankFrameTimeMs: obj2.transition_jank_frame_time_ms, transitionTotalFrameTimeMs: obj2.transition_total_frame_time_ms, transitionTimeoutCount: obj2.transition_timeout_count, steadyFrameCount: obj2.steady_frame_count, steadyJankFrameCount: obj2.steady_jank_frame_count, steadyJankFrameTimeMs: obj2.steady_jank_frame_time_ms, steadyTotalFrameTimeMs: obj2.steady_total_frame_time_ms } = item);
              return obj;
            }), 1);
            return submitEventsImmediately(items, undefined, { requireSingleRequest: true });
          }, (sessionId) => {
            const items = [sessionId.sessionId];
            return obj.ackReports(items);
          });
        }
      });
      const catchPromise = nextPromise.catch((error) => {
        logger.error("Failed to deliver pending jank sessions", error);
      });
      catchPromise.finally(() => {
        self._isDelivering = false;
      });
    }
  }
}
const prototype = JankSessionManager.prototype;
const jankSessionManager = new JankSessionManager();
let result = size.fileFinishedImporting("modules/jank_stats/native/JankSessionManager.android.tsx");

export default jankSessionManager;
