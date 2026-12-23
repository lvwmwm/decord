// Module ID: 10037
// Function ID: 10038
// Name: createDismissContentFailureReporter
// Dependencies: [1071, 3, 6278, 9945, 9939, 9937, 1259, 9951, 6237, 2]
// Exports: createDismissContentFailureReporter

// Module 10037 (createDismissContentFailureReporter)
import LoggerDefault from "Logger" /* 3 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import SessionHeartbeatScheduler from "SessionHeartbeatScheduler" /* 6237 */;
import SessionAdGenerator from "SessionAdGenerator" /* 9937 */;
import QuestDataUtils from "QuestDataUtils" /* 9939 */;
import getDeviceMetadataDefault from "getDeviceMetadata" /* 9951 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

function getErrorType(status) {
  if (null != status.status) {
    if (status.status > 0) {
      return "http";
    }
  }
  const items = [status.cause, ];
  let cause;
  if (status.cause instanceof Error) {
    cause = status.cause.cause;
  }
  items[1] = cause;
  const iter = items[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    if (null != nextResult) {
      if (typeof tmp3 === "object") {
        if ("timeout" in tmp3) {
          if (null != tmp3.timeout) {
            iter.return();
            return "timeout";
          }
        }
        if ("code" in tmp3) {
          if ("ABORTED" === tmp3.code) {
            iter.return();
            let str2 = "aborted";
            return "aborted";
          }
        }
        if ("crossDomain" in tmp3) {
          if (true === tmp3.crossDomain) {
            iter.return();
            let str = "network";
            return "network";
          }
        }
      }
    }
    continue;
  }
  let str3 = "unknown";
  if (0 === status.status) {
    str3 = "network";
  }
  return str3;
}
const AnalyticEvents = Constants.AnalyticEvents;
let tmp2 = new LoggerDefault("QuestDismissal");
let closure_4 = tmp2;
const result = size.fileFinishedImporting("modules/quests/lib/analytics/createDismissContentFailureReporter.tsx");

export function createDismissContentFailureReporter(adCreativeId, QUEST, content_id, arg3) {
  let creative_type;
  let decisionData;
  let logger;
  let metadata_sealed;
  let questPlacementFromQuestContent;
  let tmp2Result;
  let tmp4;
  let traffic_metadata_sealed;
  _require = QUEST;
  let closure_1 = content_id;
  ({ decisionData, metadataSealed: dependencyMap, trafficMetadataSealed: AnalyticEvents } = arg3);
  let obj = { ad_content_id: adCreativeId, creative_type, quest_id: tmp4, content_id, content_name: tmp2Result.getQuestContentName(content_id), placement: questPlacementFromQuestContent };
  let merged = Object.assign(decisionData);
  creative_type = decisionData.creative_type;
  if (creative_type == null) {
    creative_type = QUEST;
  }
  let tmp2 = _require;
  tmp4 = null;
  if (QUEST === require("AdCreativeType").AdCreativeType.QUEST) {
    tmp4 = adCreativeId;
  }
  tmp2Result = tmp2(9945);
  const tmp2Result2 = tmp2(9939);
  questPlacementFromQuestContent = tmp2Result2.getQuestPlacementFromQuestContent(content_id);
  if (questPlacementFromQuestContent == null) {
    questPlacementFromQuestContent = null;
  }
  return (status) => {
    let str3;
    let uuid1;
    function getApiErrorCode(cause) {
      cause = cause.cause;
      if (null != cause) {
        if (typeof cause === "object") {
          if ("body" in cause) {
            const body = cause.body;
            let code = null;
            if (null != body) {
              code = null;
              if (typeof body === "object") {
                code = null;
                if ("code" in body) {
                  code = null;
                  if (typeof body.code === "number") {
                    const _Number = Number;
                    code = null;
                    if (Number.isFinite(body.code)) {
                      code = body.code;
                    }
                  }
                }
              }
            }
            return code;
          }
        }
      }
      return null;
    }
    try {
      const obj = { status_code: status, error_code: status.code, error_type: getErrorType(status) };
      const merged = Object.assign(obj);
      status = status.status ?? null;
      const tmp2 = obj;
      try {
        logger.error("Failed to dismiss ad content", status, obj);
      } catch (err) {
      }
      const obj2 = SessionAdGenerator;
      const currentAdSession = obj2.getCurrentAdSession();
      let uuid;
      if (currentAdSession != null) {
        uuid = currentAdSession.uuid;
      }
      if (uuid == null) {
        uuid = null;
      }
      const error_type = tmp9.error_type;
      const tmp19 = getApiErrorCode(status);
      const obj3 = { client_ad_session_id: uuid, billing_session_id: uuid1, status_code: obj.status_code, metadata_sealed: dependencyMap, traffic_metadata_sealed: AnalyticEvents, action: "DISMISS", api_error_code: tmp19, error_type: str3, reason: error_type };
      const track = AnalyticsUtilsDefault.track;
      const AD_CLIENT_ACTION_FAILED = AnalyticEvents.AD_CLIENT_ACTION_FAILED;
      AnalyticsUtilsDefault;
      const merged1 = Object.assign(getDeviceMetadataDefault());
      const tmp13Result = QuestDataUtils;
      if (tmp13Result.isBillableQuestContent(content_id, QUEST)) {
        uuid1 = uuid;
      } else {
        const tmp13Result2 = SessionHeartbeatScheduler;
        const activeSessionUnsafe = tmp13Result2.getActiveSessionUnsafe();
        uuid1 = undefined;
        if (activeSessionUnsafe != null) {
          uuid1 = activeSessionUnsafe.uuid;
        }
        if (uuid1 == null) {
          uuid1 = null;
        }
      }
      const merged2 = Object.assign(tmp2);
      str3 = "api";
      if (null == tmp19) {
        let str4 = "network";
        if ("http" === error_type) {
          str4 = "http";
        }
        str3 = str4;
      }
      track(AD_CLIENT_ACTION_FAILED, obj3, { flush: true });
    } catch (tmp36) {
      try {
        logger.error("Failed to report ad content dismissal failure", tmp36);
      } catch (err) {
      }
    }
  };
}
