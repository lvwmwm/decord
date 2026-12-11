// Module ID: 9732
// Function ID: 9733
// Name: QuestActionCreators
// Dependencies: [5, 9730, 9733, 6098, 5588, 6097, 9696, 9698, 6106, 1071, 3, 6109, 1287, 572, 5916, 1113, 9705, 1244, 5914, 1266, 9734, 9835, 6113, 9836, 9740, 8020, 8027, 9837, 9838, 6072, 9738, 5292, 6108, 9840, 9841, 9713, 9859, 1258, 9752, 9861, 9844, 1088, 9862, 9860, 9863, 2, 9865]
// Exports: checkInPlatformQuest, claimRewardModalReward, completeQuestPreview, dismissProgressTrackingFailureNotice, dismissQuestActivityModal, dismissQuestContent, enrollInQuest, fetchClaimedQuests, fetchEarnedQuestToDeliver, fetchQuest, fetchQuestHomeHero, fetchQuestHomeHeroPreview, fetchQuestPreview, fetchQuestRewardCode, fetchQuestToDeliver, fetchVideoTranscript, manualStopConsoleQuest, manuallyStartConsoleQuest, markAdContentSeen, markAdContentUnseen, markQuestDiscovered, overrideQuestForPlacement, questsVisibleMobileMessagesChanged, resetOptimisticProgress, resetQuestDismissibilityStatus, resetQuestPreviewStatus, resetQuestSeriesRewardPreviewStatus, resetRecentQuestCompletions, selectTaskPlatform, sendHeartbeat, setAutoEnroll, updateOptimisticProgress, updatePrevRestingQuestDockMode, updateQuestDockExpandedOnScreen, updateQuestDockVisibilityEligibility, updateVideoProgress

// Module 9732 (QuestActionCreators)
import LoggerDefault from "Logger" /* 3 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import DurationsDefault from "Durations" /* 1088 */;
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1266 */;
import HTTPUtils from "HTTPUtils" /* 1287 */;
import TrackedHTTPUtilsDefault from "TrackedHTTPUtils" /* 5914 */;
import SessionHeartbeatScheduler from "SessionHeartbeatScheduler" /* 6072 */;
import QuestTypes from "QuestTypes" /* 6109 */;
import AdCreativeType from "AdCreativeType" /* 6113 */;
import VideoQuestUIStore2 from "VideoQuestUIStore" /* 9698 */;
import AdDecisionUtils from "AdDecisionUtils" /* 9713 */;
import SidebarVisibilityMethodStore from "SidebarVisibilityMethodStore" /* 9733 */;
import captureAdUserAction2 from "captureAdUserAction" /* 9734 */;
import QuestDataUtils from "QuestDataUtils" /* 9740 */;
import captureAdUserActionTypes from "captureAdUserActionTypes" /* 9835 */;
import VirtualCurrencyUtils from "VirtualCurrencyUtils" /* 9836 */;
import DiscordAppStateDefault from "DiscordAppState" /* 9860 */;
import EarnedDecisionRoundtripTrackerDefault from "EarnedDecisionRoundtripTracker" /* 9861 */;
import QuestHomeHeroSharedAdRefreshExperiment2 from "QuestHomeHeroSharedAdRefreshExperiment" /* 9862 */;
import AdDeliveryActionCreators from "AdDeliveryActionCreators" /* 9865 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import AdDeliveryStore from "AdDeliveryStore" /* 9730 */;
import ExpandedGuildFolderStore from "ExpandedGuildFolderStore" /* 6098 */;
import NetworkStore from "NetworkStore" /* 5588 */;
import SortedGuildStore from "SortedGuildStore" /* 6097 */;
import QuestStore from "QuestStore" /* 9696 */;
import QuestConstants from "QuestConstants" /* 6106 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let _null, ad_content_id, closure_5, content, metadataSealed, noFillAdContentId, quest, stack_trace, text, uuid2;

let closure_12;
let closure_14;
let closure_15;
let closure_16;
let map1;
let obj = function _manuallyStartConsoleQuest() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let error_hints_v2;
    let intl2;
    let items;
    let items1;
    let tmp43;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c8 === 2) {
      c8 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c6;
      try {
        let message;
        let anyErrorMessage;
        let flag;
        let body;
        c8 = 2;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            message = tmp;
            anyErrorMessage = tmp4;
            flag = closure_1;
            if (closure_1 === undefined) {
              flag = false;
            }
            body = undefined;
            anyErrorMessage = undefined;
            message = undefined;
            c7 = 1;
            c8 = 1;
            return { value: "format", done: null };
          }
        } else if (1 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            c6 = 1;
            const HTTP = closure_132_0(closure_132_2[12]).HTTP;
            const request = { url: closure_132_16.QUEST_ON_CONSOLE_START(closure_0), query: tmp43, failImmediatelyWhenRateLimited: true, rejectWithError: false };
            const post = HTTP.post;
            tmp43 = undefined;
            if (flag) {
              const obj6 = { preview: flag };
              tmp43 = obj6;
            }
            c7 = 3;
            c8 = 1;
            const obj7 = { value: post(request), done: false };
            return obj7;
          }
        } else if (2 === c7) {
          c6 = 0;
          const self = this;
          const self2 = this;
          const tmp20 = new closure_132_1(closure_132_2[14])(closure_5);
          anyErrorMessage = tmp20;
          if (429 === anyErrorMessage.status) {
            const obj8 = { errorHints: items };
            const obj9 = { type: closure_132_0(closure_132_2[11]).QuestConsoleStartErrorLocal.RATE_LIMITED, message: intl2.string(closure_132_0(closure_132_2[15]).t.Whhv4w), connected_account_id: "", connected_account_type: "" };
            intl2 = closure_132_0(closure_132_2[15]).intl;
            items = [obj9];
            c8 = 3;
            const obj10 = { value: obj8, done: true };
            return obj10;
          } else {
            anyErrorMessage = anyErrorMessage.getAnyErrorMessage();
            let closure_2 = anyErrorMessage;
            if (anyErrorMessage == null) {
              const intl = closure_132_0(closure_132_2[15]).intl;
              closure_2 = intl.string(closure_132_0(closure_132_2[15]).t.xSCvBf);
            }
            message = closure_2;
            const obj11 = { errorHints: items1 };
            const obj12 = { type: closure_132_0(closure_132_2[11]).QuestConsoleStartErrorLocal.GENERIC, message, connected_account_id: "", connected_account_type: "" };
            items1 = [obj12];
            c8 = 3;
            const obj13 = { value: obj11, done: true };
            return obj13;
          }
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 0;
          c8 = 3;
          const obj14 = { value, done: true };
          return obj14;
        } else {
          body = value.body;
          if (null != body.quest_user_status) {
            const obj15 = { type: "QUESTS_USER_STATUS_UPDATE", user_status: body.quest_user_status };
            const obj2 = closure_132_1(closure_132_2[13]);
            obj2.dispatch(obj15);
          } else if (null != body.error_hints_v2) {
            if (body.error_hints_v2.length > 0) {
              const obj16 = { errorHints: error_hints_v2.slice(0, 5) };
              error_hints_v2 = body.error_hints_v2;
              c6 = 0;
              c8 = 3;
              obj = { value: obj16, done: true };
              return obj;
            }
          }
          c6 = 0;
          const obj17 = { errorHints: [] };
          c8 = 3;
          const obj18 = { value: obj17, done: true };
          return obj18;
        }
      } catch (tmp45) {
        closure_5 = tmp45;
        if (0 === c6) {
          c8 = 3;
          throw tmp45;
        } else {
          c7 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _manualStopConsoleQuest() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    if (c1 === 2) {
      c1 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c1 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c1 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            const HTTP = HTTPUtils.HTTP;
            const obj4 = { url: authStore3.QUEST_ON_CONSOLE_STOP(closure_0), rejectWithError: false };
            const post = HTTP.post;
            c2 = 1;
            c1 = 1;
            const obj5 = { value: post(obj4), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c1 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c1 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp8) {
        c1 = 3;
        throw tmp8;
      }
    }
  });
  return obj(...arguments);
};
obj = function _resetRecentQuestCompletions() {
  let constants;
  obj = _asyncToGenerator(async (arg0, value) => {
    if (c0 === 2) {
      c0 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c0 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            c0 = 3;
            throw value;
          } else if (arg0 === 2) {
            c0 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            const HTTP = HTTPUtils.HTTP;
            const obj4 = { url: constants.QUESTS_RESET_RECENT_QUEST_COMPLETIONS, rejectWithError: false };
            c1 = 1;
            c0 = 1;
            const obj5 = { value: HTTP.del(obj4), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c0 = 3;
          throw value;
        } else if (arg0 === 2) {
          c0 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c0 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp7) {
        c0 = 3;
        throw tmp7;
      }
    }
  });
  return obj(...arguments);
};
function fetchCurrentQuests() {
  return obj(...arguments);
}
obj = function _fetchCurrentQuests() {
  let constants;
  obj = _asyncToGenerator(async function(arg0, value) {
    let closure_3;
    let obj10;
    let tmp15;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let tmp26;
      let c4;
      try {
        let items;
        let dispatch;
        let quests2;
        let questEnrollmentBlockedUntil;
        let questAccessSuspendedUntil;
        let quests;
        let rawIds;
        let closure_8;
        let droppedByConfigVersion;
        let validIds;
        let droppedByPlatformFilter;
        let removedFromStore;
        let excludedQuests;
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_2 = tmp;
            items = undefined;
            dispatch = undefined;
            quests2 = undefined;
            tmp26 = undefined;
            questEnrollmentBlockedUntil = undefined;
            questAccessSuspendedUntil = undefined;
            quests = undefined;
            rawIds = undefined;
            closure_8 = undefined;
            droppedByConfigVersion = undefined;
            validIds = undefined;
            droppedByPlatformFilter = undefined;
            removedFromStore = undefined;
            excludedQuests = undefined;
            if (!QuestStore.isFetchingCurrentQuests) {
              let closure_0 = 0;
              quests = tmp64.quests;
              items = [];
              closure_0 = HermesBuiltin.arraySpread(items, quests.keys(), closure_0);
              const obj3 = DispatcherDefault;
              obj3.dispatch({ type: "QUESTS_FETCH_CURRENT_QUESTS_BEGIN" });
              c4 = 1;
              const HTTP = HTTPUtils.HTTP;
              const obj5 = { url: constants.QUESTS_CURRENT_QUESTS, rejectWithError: false };
              dispatch = HTTP.get(obj5);
              c5 = 2;
              c6 = 1;
              const obj6 = { value: dispatch, done: false };
              return obj6;
            }
          }
        } else if (1 === tmp4) {
          c4 = 0;
          let closure_14 = tmp26;
          dispatch = closure_130_1(closure_130_2[13]).dispatch;
          const obj7 = { type: "QUESTS_FETCH_CURRENT_QUESTS_FAILURE", error: tmp15 };
          const self2 = this;
          const self = this;
          const tmp11 = closure_130_1(closure_130_2[13]);
          tmp15 = new closure_130_1(closure_130_2[14])(closure_14);
          dispatch(obj7);
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c6 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          dispatch = value;
          quests2 = dispatch.body.quests;
          const found = quests2.filter((item) => {
            obj = closure_1_0(closure_1_2[16]);
            return obj.isQuestWithKnownConfigVersion(item);
          });
          tmp26 = found.map((item) => {
            obj = closure_1_0(closure_1_2[16]);
            return obj.questWithUserStatusFromServer(item);
          });
          questEnrollmentBlockedUntil = dispatch.body.quest_enrollment_blocked_until;
          questAccessSuspendedUntil = dispatch.body.quest_access_suspended_until;
          quests = tmp26.filter((userStatus) => {
            userStatus = userStatus.userStatus;
            let claimedAt;
            if (userStatus != null) {
              claimedAt = userStatus.claimedAt;
            }
            return null != claimedAt || userStatus.config.rewardsConfig.platforms.length > 0;
          });
          rawIds = quests2.map((id) => id.id);
          closure_8 = tmp26.map((id) => id.id);
          droppedByConfigVersion = rawIds.filter((item) => !closure_1_8.includes(item));
          validIds = quests.map((id) => id.id);
          droppedByPlatformFilter = closure_8.filter((item) => !validIds.includes(item));
          removedFromStore = items.filter((item) => !validIds.includes(item));
          const obj9 = { category: "quests.fetch", message: "fetchCurrentQuests completed", data: obj10 };
          obj10 = { rawCount: rawIds.length, rawIds, validCount: validIds.length, validIds, prevQuestIds: items, droppedByConfigVersion, droppedByPlatformFilter, removedFromStore };
          const obj8 = closure_130_1(closure_130_2[17]);
          obj8.addBreadcrumb(obj9);
          const excluded_quests = dispatch.body.excluded_quests;
          excludedQuests = excluded_quests.map((item) => {
            obj = closure_1_0(closure_1_2[16]);
            return obj.excludedQuestFromServer(item);
          });
          const obj12 = { type: "QUESTS_FETCH_CURRENT_QUESTS_SUCCESS", quests, excludedQuests, questEnrollmentBlockedUntil, questAccessSuspendedUntil };
          const obj11 = closure_130_1(closure_130_2[13]);
          obj11.dispatch(obj12);
          c4 = 0;
        }
        c6 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp26) {
        if (0 === c4) {
          c6 = 3;
          throw tmp26;
        } else {
          c5 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _sendHeartbeat() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let c0;
    let c1;
    let c2;
    let c4;
    let c5;
    let obj2;
    let obj6;
    let obj7;
    let obj8;
    let terminal;
    let tmp26;
    let closure_0 = arg0;
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let executable_fingerprint;
      try {
        let questId;
        let _var;
        let application_id;
        let executable_path;
        let body;
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_3 = tmp;
            let closure_2 = tmp4;
            questId = undefined;
            _var = undefined;
            application_id = undefined;
            terminal = undefined;
            executable_path = undefined;
            executable_fingerprint = undefined;
            ({ questId: c0, streamKey: c1, applicationId: c2, terminal } = closure_0);
            const tmp59 = closure_0;
            if (terminal === undefined) {
              terminal = false;
            }
            ({ executablePath: c4, executableFingerprint: c5 } = tmp59);
            body = undefined;
            c6 = 1;
            c7 = 1;
            return { value: "format", done: null };
          }
        } else if (1 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            executable_fingerprint = 1;
            const request = { url: closure_131_16.QUESTS_HEARTBEAT(questId), body: obj6, trackedActionData: obj7, rejectWithError: false };
            const post = closure_131_1(closure_131_2[18]).post;
            const tmp44 = closure_131_1(closure_131_2[18]);
            obj6 = { stream_key: _var, application_id, terminal, executable_path, executable_fingerprint };
            obj7 = { event: closure_131_0(closure_131_2[19]).NetworkActionNames.QUEST_HEARTBEAT, properties: obj8 };
            obj8 = { quest_id: questId, application_id, terminal, is_overlay: false, stack_trace: _var, is_playtime_eligible: true };
            const _Error = Error;
            const self3 = this;
            const self4 = this;
            const error = new Error();
            const stack = error.stack;
            _var = stack;
            if (stack == null) {
              _var = "";
            }
            c6 = 3;
            c7 = 1;
            const obj9 = { value: post(request), done: false };
            return obj9;
          }
        } else {
          if (2 === c6) {
            executable_fingerprint = 0;
            let closure_7 = closure_4;
            const obj10 = { type: "QUESTS_SEND_HEARTBEAT_FAILURE", error: tmp26, questId, streamKey: _var };
            const dispatch2 = closure_131_1(closure_131_2[13]).dispatch;
            const self = this;
            const self2 = this;
            const tmp22 = closure_131_1(closure_131_2[13]);
            tmp26 = new closure_131_1(closure_131_2[14])(closure_7);
            dispatch2(obj10);
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            executable_fingerprint = 0;
            c7 = 3;
            const obj11 = { value, done: true };
            return obj11;
          } else {
            body = value;
            obj = { type: "QUESTS_SEND_HEARTBEAT_SUCCESS", userStatus: obj2.questUserStatusFromServer(body.body), questId, streamKey: _var };
            const dispatch = closure_131_1(closure_131_2[13]).dispatch;
            const tmp9 = closure_131_1(closure_131_2[13]);
            obj2 = closure_131_0(closure_131_2[16]);
            dispatch(obj);
            executable_fingerprint = 0;
          }
          c7 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp32) {
        closure_4 = tmp32;
        if (0 === executable_fingerprint) {
          c7 = 3;
          throw tmp32;
        } else {
          c6 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _enrollInQuest() {
  let constants;
  let enrolling;
  obj = _asyncToGenerator(async (questId, arg1) => {
    let closure_2;
    let closure_1 = arg1;
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      let obj13;
      let tmp33;
      let tmp34;
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let userStatus;
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_3 = tmp;
              closure_1 = undefined;
              userStatus = undefined;
              if (null != closure_1.questContentCTA) {
                const questContentCTA = tmp54.questContentCTA;
                const obj5 = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL, adCreativeType: AdCreativeType.AdCreativeType.QUEST, adCreativeId: questId, questContentCTA, surfaceId: null, sourceQuestContent: null, questContentPosition: null, questContentRowIndex: null };
                const captureAdUserAction = captureAdUserAction2.captureAdUserAction;
                captureAdUserAction2;
                ({ questContent: obj24.surfaceId, sourceQuestContent: obj24.sourceQuestContent, questContentPosition: obj24.questContentPosition, questContentRowIndex: obj24.questContentRowIndex } = closure_1);
                captureAdUserAction(obj5);
              }
              if (questId === closure_2_13) {
                const obj7 = VirtualCurrencyUtils;
                const result = obj7.dismissOrbsOnboardingExperience();
              }
              if (enrolling.isEnrolling(questId)) {
                c6 = 3;
                return { value: { type: constants.PREVIOUS_IN_FLIGHT_REQUEST }, done: true };
              } else {
                const obj12 = { type: "QUESTS_ENROLL_BEGIN", questId };
                const obj8 = DispatcherDefault;
                obj8.dispatch(obj12);
                c4 = 1;
                const obj10 = QuestDataUtils;
                const adMetadataSealed = obj10.getAdMetadataSealed(tmp54.questContent);
                const obj11 = QuestDataUtils;
                const adTrafficMetadataSealed = obj11.getAdTrafficMetadataSealed(tmp54.questContent, tmp53);
                const HTTP = HTTPUtils.HTTP;
                const request = { url: closure_2_16.QUESTS_ENROLL(questId), body: obj13, rejectWithError: true };
                const post = HTTP.post;
                obj13 = { location: closure_1.questContent, metadata_sealed: tmp33, traffic_metadata_sealed: tmp34 };
                const obj14 = QuestDataUtils;
                const merged = Object.assign(obj14.getAdDecisionData(tmp53, tmp54.questContent));
                tmp33 = null;
                if (null != adMetadataSealed) {
                  tmp33 = adMetadataSealed;
                }
                tmp34 = null;
                if (null != adTrafficMetadataSealed) {
                  tmp34 = adTrafficMetadataSealed;
                }
                c5 = 2;
                c6 = 1;
                const obj15 = { value: post(request), done: false };
                return obj15;
              }
            }
          } else if (1 === c5) {
            c4 = 0;
            const obj16 = { type: "QUESTS_ENROLL_FAILURE", questId };
            const obj3 = closure_131_1(closure_131_2[13]);
            obj3.dispatch(obj16);
            c6 = 3;
            return { value: { type: closure_131_25.UNKNOWN_ERROR }, done: true };
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            return { value, done: true };
          } else {
            closure_1 = value;
            const obj20 = closure_131_0(closure_131_2[16]);
            userStatus = obj20.questUserStatusFromServer(closure_1.body);
            const obj22 = { type: "QUESTS_ENROLL_SUCCESS", enrolledQuestUserStatus: userStatus };
            const obj21 = closure_131_1(closure_131_2[13]);
            obj21.dispatch(obj22);
            c4 = 0;
            c6 = 3;
            return { value: { type: closure_131_25.SUCCESS, userStatus }, done: true };
          }
        } catch (tmp36) {
          if (0 === c4) {
            c6 = 3;
            throw tmp36;
          } else {
            c5 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _checkInPlatformQuest() {
  obj = _asyncToGenerator(async (arg0) => {
    let closure_1;
    let closure_2;
    let body = arg0;
    let c3 = 0;
    let c4 = 0;
    return (async (arg0) => {
      const HTTP = HTTPUtils.HTTP;
      const post = HTTP.post;
      const obj4 = { url: closure_2_16.QUESTS_IN_PLATFORM_CHECK(body), rejectWithError: true };
      body = await post(obj4);
      const obj7 = closure_130_0(closure_130_2[16]);
      const tmp4 = obj7.questUserStatusFromServer(body.body.quest_user_status);
      const obj9 = { type: "QUESTS_IN_PLATFORM_CHECK_SUCCESS", userStatus: tmp4 };
      const obj8 = closure_130_1(closure_130_2[13]);
      obj8.dispatch(obj9);
      return tmp4;
    })();
  });
  return obj(...arguments);
};
function claimQuestReward(id, defaultPlatform, QUEST_HOME_MOBILE) {
  function trackClaimQuestReward() {
    return obj(...arguments);
  }
  obj = map;
  const value = map.get(id);
  if (null != value) {
    return value;
  } else {
    const tmp4 = trackClaimQuestReward(id, defaultPlatform, QUEST_HOME_MOBILE);
    const result = obj.set(id, tmp4);
    return tmp4;
  }
}
obj = function _trackClaimQuestReward() {
  obj = _asyncToGenerator(async (arg0, value, arg2) => {
    function performClaimQuestReward() {
      return closure_1_31(...arguments);
    }
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    if (c8 === 2) {
      c8 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c6;
      try {
        c8 = 2;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_4 = tmp;
            let closure_3 = tmp4;
            c6 = 1;
            c7 = 2;
            c8 = 1;
            const obj4 = { value: performClaimQuestReward(closure_0, closure_1, closure_2), done: false };
            return obj4;
          }
        } else if (1 === c7) {
          c6 = 0;
          closure_132_28.delete(closure_0);
          throw closure_5;
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 0;
          closure_132_28.delete(closure_0);
          c8 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          c6 = 0;
          closure_132_28.delete(closure_0);
          c8 = 3;
          obj = { value, done: true };
          return obj;
        }
      } catch (tmp25) {
        closure_5 = tmp25;
        if (0 === c6) {
          c8 = 3;
          throw tmp25;
        } else {
          c7 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _performClaimQuestReward() {
  obj = _asyncToGenerator(async (questId, platform, arg2) => {
    let closure_2 = arg2;
    let c7 = 0;
    let c8 = 0;
    let c6 = 0;
    return (async function(arg0, value, arg2) {
      let obj6;
      let tmp30;
      let tmp35;
      let tmp36;
      if (c8 === 2) {
        c8 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c8 = 2;
          if (0 === c7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              return { value, done: true };
            } else {
              closure_4 = tmp;
              closure_3 = tmp4;
              platform = undefined;
              value = undefined;
              const obj5 = { type: "QUESTS_CLAIM_REWARD_BEGIN", questId };
              const obj12 = DispatcherDefault;
              obj12.dispatch(obj5);
              c6 = 1;
              const obj14 = QuestDataUtils;
              const adMetadataSealed = obj14.getAdMetadataSealed(value);
              const obj15 = QuestDataUtils;
              const adTrafficMetadataSealed = obj15.getAdTrafficMetadataSealed(value, questId);
              const HTTP = HTTPUtils.HTTP;
              const request = { url: closure_2_16.QUESTS_CLAIM_REWARD(questId), body: obj6, rejectWithError: false };
              const post = HTTP.post;
              obj6 = { platform, location: value, metadata_sealed: tmp35, traffic_metadata_sealed: tmp36 };
              const obj18 = QuestDataUtils;
              const merged = Object.assign(obj18.getAdDecisionData(questId, value));
              tmp35 = null;
              if (null != adMetadataSealed) {
                tmp35 = adMetadataSealed;
              }
              tmp36 = null;
              if (null != adTrafficMetadataSealed) {
                tmp36 = adTrafficMetadataSealed;
              }
              c7 = 2;
              c8 = 1;
              const obj7 = { value: post(request), done: false };
              return obj7;
            }
          } else if (1 === c7) {
            c6 = 0;
            closure_3 = closure_5;
            const obj8 = { type: "QUESTS_CLAIM_REWARD_FAILURE", error: tmp30, questId };
            const dispatch = closure_132_1(closure_132_2[13]).dispatch;
            const self = this;
            const self2 = this;
            closure_132_1(closure_132_2[13]);
            tmp30 = new closure_132_1(closure_132_2[14])(closure_3);
            dispatch(obj8);
            throw closure_3;
          } else if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            c8 = 3;
            return { value, done: true };
          } else {
            platform = value;
            const obj11 = closure_132_0(closure_132_2[16]);
            value = obj11.questsEntitlementsFromServer(platform.body);
            if (0 === value.errors.length) {
              const obj10 = { type: "QUESTS_CLAIM_REWARD_SUCCESS", questId, entitlements: value };
              const obj3 = closure_132_1(closure_132_2[13]);
              obj3.dispatch(obj10);
            } else {
              const obj13 = { type: "QUESTS_CLAIM_REWARD_FAILURE", error: value.errors, questId };
              obj = closure_132_1(closure_132_2[13]);
              obj.dispatch(obj13);
            }
            c6 = 0;
            c8 = 3;
            return { value, done: true };
          }
        } catch (tmp37) {
          closure_5 = tmp37;
          if (0 === c6) {
            c8 = 3;
            throw tmp37;
          } else {
            c7 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _fetchQuestRewardCode() {
  let fetchingRewardCode;
  obj = _asyncToGenerator(async (questId) => {
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async function(arg0, value) {
      let obj2;
      let tmp25;
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp;
              body = undefined;
              if (!fetchingRewardCode.isFetchingRewardCode(questId)) {
                const obj6 = { type: "QUESTS_FETCH_REWARD_CODE_BEGIN", questId };
                const obj5 = DispatcherDefault;
                obj5.dispatch(obj6);
                c4 = 1;
                const HTTP = HTTPUtils.HTTP;
                const get = HTTP.get;
                c5 = 2;
                c6 = 1;
                const obj7 = { url: closure_2_16.QUESTS_REWARD_CODE(questId), rejectWithError: false };
                const obj8 = { value: get(obj7), done: false };
                return obj8;
              }
            }
          } else if (1 === c5) {
            c4 = 0;
            closure_2 = closure_3;
            const obj9 = { type: "QUESTS_FETCH_REWARD_CODE_FAILURE", error: tmp25, questId };
            const dispatch2 = closure_130_1(closure_130_2[13]).dispatch;
            const self = this;
            const self2 = this;
            closure_130_1(closure_130_2[13]);
            tmp25 = new closure_130_1(closure_130_2[14])(closure_2);
            dispatch2(obj9);
            throw closure_2;
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            return { value, done: true };
          } else {
            body = value;
            obj = { type: "QUESTS_FETCH_REWARD_CODE_SUCCESS", questId, rewardCode: obj2.questsRewardCodeFromServer(body.body) };
            const dispatch = closure_130_1(closure_130_2[13]).dispatch;
            closure_130_1(closure_130_2[13]);
            obj2 = closure_130_0(closure_130_2[16]);
            dispatch(obj);
            c4 = 0;
          }
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp36) {
          closure_3 = tmp36;
          if (0 === c4) {
            c6 = 3;
            throw tmp36;
          } else {
            c5 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _dismissQuestContent() {
  let dismissingContent;
  obj = _asyncToGenerator(async (arg0, content_id) => {
    let closure_0 = arg0;
    let c7 = 0;
    let c8 = 0;
    let c6 = 0;
    return (async function(arg0, value) {
      let obj20;
      let tmp52;
      if (c8 === 2) {
        c8 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let c6;
        try {
          let obj12;
          let c3;
          c8 = 2;
          if (0 === c7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              return { value, done: true };
            } else {
              closure_4 = tmp;
              closure_3 = tmp4;
              obj12 = undefined;
              c3 = undefined;
              let obj11;
              body = undefined;
              error = undefined;
              const isDismissingContentResult = dismissingContent.isDismissingContent(quest_id);
              const obj22 = QuestDataUtils;
              if (!isDismissingContentResult) {
                if (obj22.isDismissible(content_id)) {
                  const obj6 = { type: "QUESTS_DISMISS_CONTENT_BEGIN", questId: quest_id, content: content_id };
                  const obj7 = DispatcherDefault;
                  obj7.dispatch(obj6);
                  c3 = false;
                  c6 = 1;
                  const obj9 = QuestDataUtils;
                  const adTrafficMetadataSealed = obj9.getAdTrafficMetadataSealed(tmp98, tmp97);
                  const obj10 = QuestDataUtils;
                  const adDecisionData = obj10.getAdDecisionData(tmp97, tmp98);
                  const obj8 = {};
                  const merged = Object.assign(adDecisionData);
                  obj11 = { traffic_metadata_sealed: tmp52 };
                  const merged1 = Object.assign(obj8);
                  tmp52 = null;
                  if (null != adTrafficMetadataSealed) {
                    tmp52 = adTrafficMetadataSealed;
                  }
                  obj12 = { decisionData: obj8, metadataSealed: null, trafficMetadataSealed: obj11.traffic_metadata_sealed };
                  c6 = 2;
                  if (adDecisionData !== closure_2_12) {
                    const obj14 = QuestDataUtils;
                    const adMetadataSealed = obj14.getAdMetadataSealed(tmp98, tmp97);
                    metadataSealed = adMetadataSealed;
                    if (adMetadataSealed == null) {
                      metadataSealed = null;
                    }
                    obj12.metadataSealed = metadataSealed;
                  }
                  c6 = 1;
                  const HTTP = closure_132_0(closure_132_2[12]).HTTP;
                  const request = { url: closure_132_16.QUESTS_DISMISS_CONTENT(quest_id, content_id), body: obj11, rejectWithError: false };
                  const post = HTTP.post;
                  c7 = 3;
                  c8 = 1;
                  const obj13 = { value: post(request), done: false };
                  return obj13;
                }
              }
            }
          } else if (1 === c7) {
            c6 = 0;
            let closure_7 = body;
            const self = this;
            const self2 = this;
            error = new closure_132_1(closure_132_2[14])(closure_7);
            const obj15 = { type: "QUESTS_DISMISS_CONTENT_FAILURE", error, questId: quest_id };
            const tmp27 = new closure_132_1(closure_132_2[14])(closure_7);
            const obj5 = closure_132_1(closure_132_2[13]);
            obj5.dispatch(obj15);
            const tmp34 = c3;
            if (!tmp34) {
              if (null != obj12) {
                const obj21 = closure_132_0(closure_132_2[27]);
                obj21.createDismissContentFailureReporter(quest_id, closure_132_0(closure_132_2[22]).AdCreativeType.QUEST, content_id, obj12)(error);
                c6 = 0;
              }
            }
          } else if (2 === c7) {
            c6 = 1;
          } else if (3 === c7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              c8 = 3;
              return { value, done: true };
            } else {
              body = value;
              c3 = true;
              const obj17 = { type: "QUESTS_DISMISS_CONTENT_SUCCESS", dismissedQuestUserStatus: obj20.questUserStatusFromServer(body.body) };
              const dispatch = closure_132_1(closure_132_2[13]).dispatch;
              closure_132_1(closure_132_2[13]);
              obj20 = closure_132_0(closure_132_2[16]);
              dispatch(obj17);
              if (closure_132_18.has(content_id)) {
                const obj18 = { quest_id };
                const obj2 = closure_132_0(closure_132_2[25]);
                obj2.fireSurveyAction(closure_132_0(closure_132_2[26]).SurveyActionTypes.QUEST_DISMISSED, obj18);
              }
              c6 = 0;
            }
          } else if (4 === c7) {
            obj = { quest_id, content_id };
            closure_132_17.error("Failed to dismiss ad content", error, obj);
            c6 = 0;
          } else {
            c6 = 0;
          }
          c8 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp66) {
          body = tmp66;
          if (0 === c6) {
            c8 = 3;
            throw tmp66;
          } else if (1 === c6) {
            c7 = 1;
          } else if (2 === c6) {
            c7 = 2;
          } else if (3 === c6) {
            c7 = 4;
          } else {
            c7 = 5;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _completeQuestPreview() {
  obj = _asyncToGenerator(async (questId) => {
    let closure_1 = arg1;
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    const iter = (async function(arg0, value) {
      let obj2;
      let obj6;
      let tmp24;
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let num7;
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              closure_3 = tmp;
              body = tmp4;
              num7 = closure_1;
              if (closure_1 === undefined) {
                num7 = 1;
              }
              body = undefined;
              c6 = 1;
              c7 = 1;
              return { value: "format", done: null };
            }
          } else if (1 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              c5 = 1;
              const HTTP = closure_131_0(closure_131_2[12]).HTTP;
              const request = { url: closure_131_16.QUESTS_PREVIEW_COMPLETE(questId), body: obj6, rejectWithError: false };
              const post = HTTP.post;
              c6 = 3;
              c7 = 1;
              obj6 = { percent: num7 };
              const obj7 = { value: post(request), done: false };
              return obj7;
            }
          } else {
            if (2 === c6) {
              c5 = 0;
              closure_3 = closure_4;
              const obj8 = { type: "QUESTS_PREVIEW_UPDATE_FAILURE", error: tmp24, questId };
              const dispatch2 = closure_131_1(closure_131_2[13]).dispatch;
              const self = this;
              const self2 = this;
              closure_131_1(closure_131_2[13]);
              tmp24 = new closure_131_1(closure_131_2[14])(closure_3);
              dispatch2(obj8);
            } else if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              c7 = 3;
              return { value, done: true };
            } else {
              body = value;
              obj = { type: "QUESTS_PREVIEW_UPDATE_SUCCESS", previewQuestUserStatus: obj2.questUserStatusFromServer(body.body) };
              const dispatch = closure_131_1(closure_131_2[13]).dispatch;
              closure_131_1(closure_131_2[13]);
              obj2 = closure_131_0(closure_131_2[16]);
              dispatch(obj);
              c5 = 0;
            }
            c7 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp29) {
          closure_4 = tmp29;
          if (0 === c5) {
            c7 = 3;
            throw tmp29;
          } else {
            c6 = 2;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _resetQuestPreviewStatus() {
  obj = _asyncToGenerator(async (questId) => {
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async function(arg0, value) {
      let obj2;
      let tmp24;
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp;
              body = undefined;
              c4 = 1;
              const HTTP = HTTPUtils.HTTP;
              const request = { url: closure_2_16.QUESTS_PREVIEW_STATUS(questId), body: {}, rejectWithError: false };
              const del = HTTP.del;
              c5 = 2;
              c6 = 1;
              const obj5 = { value: del(request), done: false };
              return obj5;
            }
          } else {
            if (1 === c5) {
              c4 = 0;
              closure_2 = closure_3;
              const obj6 = { type: "QUESTS_PREVIEW_UPDATE_FAILURE", error: tmp24, questId };
              const dispatch2 = closure_130_1(closure_130_2[13]).dispatch;
              const self = this;
              const self2 = this;
              closure_130_1(closure_130_2[13]);
              tmp24 = new closure_130_1(closure_130_2[14])(closure_2);
              dispatch2(obj6);
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              c6 = 3;
              return { value, done: true };
            } else {
              body = value;
              obj = { type: "QUESTS_PREVIEW_UPDATE_SUCCESS", previewQuestUserStatus: obj2.questUserStatusFromServer(body.body) };
              const dispatch = closure_130_1(closure_130_2[13]).dispatch;
              closure_130_1(closure_130_2[13]);
              obj2 = closure_130_0(closure_130_2[16]);
              dispatch(obj);
              c4 = 0;
            }
            c6 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp28) {
          closure_3 = tmp28;
          if (0 === c4) {
            c6 = 3;
            throw tmp28;
          } else {
            c5 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _resetQuestSeriesRewardPreviewStatus() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj4;
    let closure_0 = arg0;
    if (c1 === 2) {
      c1 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c1 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c1 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            const HTTP = HTTPUtils.HTTP;
            const request = { url: authStore3.QUESTS_PREVIEW_STATUS(closure_0), query: obj4, rejectWithError: false };
            const del = HTTP.del;
            obj4 = { ad_creative_type: AdCreativeType.AdCreativeType.QUEST_HOME_HERO };
            c2 = 1;
            c1 = 1;
            const obj5 = { value: del(request), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c1 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c1 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp4) {
        c1 = 3;
        throw tmp4;
      }
    }
  });
  return obj(...arguments);
};
obj = function _resetQuestDismissibilityStatus() {
  obj = _asyncToGenerator(async (questId) => {
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async function(arg0, value) {
      let obj2;
      let tmp24;
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp;
              body = undefined;
              c4 = 1;
              const obj8 = DispatcherDefault;
              obj8.dispatch({ type: "QUESTS_DOCK_RESET_SOFT_DISMISSAL" });
              const HTTP = HTTPUtils.HTTP;
              const request = { url: closure_2_16.QUESTS_PREVIEW_DISMISSIBILITY(questId), body: {}, rejectWithError: false };
              const del = HTTP.del;
              c5 = 2;
              c6 = 1;
              const obj5 = { value: del(request), done: false };
              return obj5;
            }
          } else {
            if (1 === c5) {
              c4 = 0;
              closure_2 = closure_3;
              const obj6 = { type: "QUESTS_PREVIEW_UPDATE_FAILURE", error: tmp24, questId };
              const dispatch2 = closure_130_1(closure_130_2[13]).dispatch;
              const self = this;
              const self2 = this;
              closure_130_1(closure_130_2[13]);
              tmp24 = new closure_130_1(closure_130_2[14])(closure_2);
              dispatch2(obj6);
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              c6 = 3;
              return { value, done: true };
            } else {
              body = value;
              obj = { type: "QUESTS_PREVIEW_UPDATE_SUCCESS", previewQuestUserStatus: obj2.questUserStatusFromServer(body.body) };
              const dispatch = closure_130_1(closure_130_2[13]).dispatch;
              closure_130_1(closure_130_2[13]);
              obj2 = closure_130_0(closure_130_2[16]);
              dispatch(obj);
              c4 = 0;
            }
            c6 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp28) {
          closure_3 = tmp28;
          if (0 === c4) {
            c6 = 3;
            throw tmp28;
          } else {
            c5 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _fetchClaimedQuests() {
  let constants;
  obj = _asyncToGenerator(async function(arg0, value) {
    let tmp21;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c3;
      try {
        let closure_1;
        let quests;
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_1 = tmp;
            quests = undefined;
            if (!QuestStore.isFetchingClaimedQuests) {
              const obj5 = DispatcherDefault;
              obj5.dispatch({ type: "QUESTS_FETCH_CLAIMED_QUESTS_BEGIN" });
              c3 = 1;
              const HTTP = HTTPUtils.HTTP;
              const obj4 = { url: constants.QUESTS_CLAIMED_QUESTS, rejectWithError: false };
              c4 = 2;
              c5 = 1;
              const obj6 = { value: HTTP.get(obj4), done: false };
              return obj6;
            }
          }
        } else if (1 === c4) {
          c3 = 0;
          closure_1 = closure_2;
          const obj7 = { type: "QUESTS_FETCH_CLAIMED_QUESTS_FAILURE", error: tmp21 };
          const dispatch = closure_129_1(closure_129_2[13]).dispatch;
          const self = this;
          const self2 = this;
          const tmp17 = closure_129_1(closure_129_2[13]);
          tmp21 = new closure_129_1(closure_129_2[14])(closure_1);
          dispatch(obj7);
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          c5 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else {
          quests = value.body.quests;
          quests = quests.map((item) => {
            obj = quests(closure_1_2[16]);
            return obj.getClaimedQuestWithUserStatusFromServer(item);
          });
          obj = closure_129_1(closure_129_2[13]);
          const obj9 = { type: "QUESTS_FETCH_CLAIMED_QUESTS_SUCCESS", quests };
          obj.dispatch(obj9);
          c3 = 0;
        }
        c5 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp30) {
        closure_2 = tmp30;
        if (0 === c3) {
          c5 = 3;
          throw tmp30;
        } else {
          c4 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _fetchQuestToDeliver() {
  obj = _asyncToGenerator(async (placement, caller_source) => {
    let closure_6;
    let closure_7;
    let closure_2 = arg2;
    let c9 = 0;
    let c10 = 0;
    let c8 = 0;
    const iter = (async function(arg0, value) {
      let ad_set_id;
      let adset_id;
      let campaign_id;
      let creative_id;
      let creative_type2;
      let creative_type3;
      let folderExpanded;
      let obj20;
      let obj22;
      let obj28;
      let obj33;
      let obj39;
      let tmp154;
      let tmp233;
      if (c10 === 2) {
        c10 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let tmp237;
        try {
          let flag;
          let closure_4;
          let tmp;
          let items;
          let closure_10;
          let uRLSearchParams;
          let result1;
          let body;
          let enabled;
          let creative1;
          let obj29;
          let creative_content;
          let id;
          let user_status;
          let closure_22;
          c10 = 2;
          if (0 === c9) {
            if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 === 2) {
              c10 = 3;
              return { value, done: true };
            } else {
              closure_5 = tmp4;
              flag = closure_2;
              if (closure_2 === undefined) {
                flag = false;
              }
              _null = undefined;
              closure_4 = undefined;
              closure_5 = undefined;
              tmp = undefined;
              tmp237 = undefined;
              items = undefined;
              let node;
              closure_10 = undefined;
              uRLSearchParams = undefined;
              result1 = undefined;
              body = undefined;
              enabled = undefined;
              creative1 = undefined;
              obj29 = undefined;
              noFillAdContentId = undefined;
              creative_content = undefined;
              id = undefined;
              user_status = undefined;
              closure_22 = undefined;
              quest = undefined;
              ad_content_id = undefined;
              c9 = 1;
              c10 = 1;
              return { value: "format", done: null };
            }
          } else if (1 === c9) {
            if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 === 2) {
              c10 = 3;
              return { value, done: true };
            } else {
              const _Date = Date;
              _null = Date.now();
              const obj36 = closure_134_1(closure_134_2[28]);
              closure_4 = obj36.recordQuestRequestAttempt("/quests/decision", caller_source, placement);
              const obj8 = { type: "QUESTS_FETCH_QUEST_TO_DELIVER_BEGIN", placement };
              const obj37 = closure_134_1(closure_134_2[13]);
              obj37.dispatch(obj8);
              c8 = 1;
              c9 = 3;
              c10 = 1;
              const obj9 = { value: obj39.getSession(), done: false };
              obj39 = closure_134_0(closure_134_2[29]);
              return obj9;
            }
          } else {
            if (2 === c9) {
              c8 = 0;
              const obj10 = { wasSuccessful: false, currentFetchedAt: _null };
              const obj25 = closure_134_1(closure_134_2[28]);
              const result = obj25.recordQuestRequestApiResponse(closure_4, obj10);
              const obj11 = { reason: _null, api_error: obj28.getAnyErrorMessage(), caller_source };
              const track2 = closure_134_1(closure_134_2[37]).track;
              const QUEST_DECISION_ROUNDTRIP_ERROR = closure_134_15.QUEST_DECISION_ROUNDTRIP_ERROR;
              closure_134_1(closure_134_2[37]);
              const merged = Object.assign(closure_134_1(closure_134_2[38])());
              message = undefined;
              if (message != null) {
                message = message.message;
              }
              _null = message;
              if (message == null) {
                _null = null;
              }
              const self3 = this;
              const self4 = this;
              obj28 = new closure_134_1(closure_134_2[14])(message);
              track2(QUEST_DECISION_ROUNDTRIP_ERROR, obj11);
              const obj14 = { type: "QUESTS_FETCH_QUEST_TO_DELIVER_FAILURE", error: tmp233, placement };
              const dispatch2 = closure_134_1(closure_134_2[13]).dispatch;
              const self5 = this;
              const self6 = this;
              closure_134_1(closure_134_2[13]);
              tmp233 = new closure_134_1(closure_134_2[14])(message);
              dispatch2(obj14);
            } else if (3 === c9) {
              if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else if (arg0 === 2) {
                c8 = 0;
                c10 = 3;
                return { value, done: true };
              } else {
                closure_5 = value;
                c9 = 4;
                c10 = 1;
                const obj16 = { value: obj22.getOrRefreshAdSession(), done: false };
                obj22 = closure_134_0(closure_134_2[30]);
                return obj16;
              }
            } else if (4 === c9) {
              if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else if (arg0 === 2) {
                c8 = 0;
                c10 = 3;
                return { value, done: true };
              } else {
                tmp = value;
                tmp237 = closure_134_5();
                if (null != tmp237) {
                  items = tmp237();
                } else {
                  items = [];
                }
                node = closure_134_8.getGuildsTree();
                const found = items.filter((item) => {
                  obj = placement(closure_2[31]);
                  if (obj.isPseudoGuildId(item)) {
                    return false;
                  } else {
                    node = node.getNode(item);
                    let parentId;
                    if (node != null) {
                      parentId = node.parentId;
                    }
                    const isFolderExpandedResult = null == parentId || folderExpanded.isFolderExpanded(node.parentId);
                    return isFolderExpandedResult;
                  }
                });
                closure_10 = found.slice(0, closure_134_0(closure_134_2[32]).MAX_BRAND_SAFETY_CONTEXT_ARRAY_LEN);
                const _URLSearchParams = URLSearchParams;
                const _String3 = String;
                const self = this;
                const self2 = this;
                const obj18 = { placement: String(placement) };
                uRLSearchParams = new URLSearchParams(obj18);
                let uuid;
                if (closure_5 != null) {
                  uuid = closure_5.uuid;
                }
                if (null != uuid) {
                  uRLSearchParams.append("client_heartbeat_session_id", closure_5.uuid);
                }
                if (null != tmp.uuid) {
                  uRLSearchParams.append("client_ad_session_id", tmp.uuid);
                }
                const item = closure_10.forEach((item) => closure_1_11.append("visible_guild_ids", item));
                const HTTP = closure_134_0(closure_134_2[12]).HTTP;
                const get = HTTP.get;
                const _HermesInternal = HermesInternal;
                const obj19 = { url: "" + closure_134_16.QUEST_FETCH_QUEST_TO_DELIVER + "?" + uRLSearchParams.toString(), rejectWithError: false, context: obj20 };
                c9 = 5;
                c10 = 1;
                obj20 = { connection_type: closure_134_7.getType() };
                const obj21 = { value: get(obj19), done: false };
                return obj21;
              }
            } else {
              if (5 === c9) {
                if (arg0 === 1) {
                  c10 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c8 = 0;
                  c10 = 3;
                  return { value, done: true };
                } else {
                  body = value.body;
                  let tmp13 = placement === closure_134_0(closure_134_2[11]).AdPlacement.MOBILE_HOME_DOCK_AREA;
                  if (!tmp13) {
                    enabled = placement === closure_134_0(closure_134_2[11]).AdPlacement.DESKTOP_ACCOUNT_PANEL_AREA;
                    if (enabled) {
                      const BountiesDesktopQuestBarExperiment = closure_134_0(closure_134_2[33]).BountiesDesktopQuestBarExperiment;
                      enabled = BountiesDesktopQuestBarExperiment.getConfig({ location: "QuestActionCreators.fetchQuestToDeliver" }).enabled;
                    }
                    tmp13 = enabled;
                  }
                  enabled = tmp13;
                  const creative = body.creative;
                  let creative_type1;
                  if (creative != null) {
                    creative_type1 = creative.creative_type;
                  }
                  if (creative_type1 !== closure_134_0(closure_134_2[22]).AdCreativeType.BOUNTY) {
                    creative1 = body.creative;
                  } else {
                    creative1 = null;
                  }
                  obj29 = null;
                  noFillAdContentId = null;
                  if (null != creative1) {
                    const creative_type = creative1.creative_type;
                    if (closure_134_0(closure_134_2[22]).AdCreativeType.QUEST === creative_type) {
                      creative_content = creative1.creative_content;
                      id = creative_content.id;
                      user_status = body.user_status;
                      closure_22 = null != user_status && user_status.quest_id !== id;
                      const tmp50 = null != user_status && user_status.quest_id !== id;
                      const tmp55 = flag;
                      if (tmp55) {
                        if (undefined !== user_status) {
                          let config;
                          const tmp57 = closure_22;
                          if (!tmp57) {
                            const obj24 = { id, config: creative_content, user_status, targeted_content: [], preview: false, traffic_metadata_sealed: body.traffic_metadata_sealed };
                            const obj5 = closure_134_0(closure_134_2[16]);
                            result1 = obj5.questWithUserStatusFromServer(obj24);
                            config = result1.config;
                          }
                          quest = config;
                          obj29 = { type: closure_134_0(closure_134_2[22]).AdCreativeType.QUEST, questId: quest.id };
                          let tmp75 = flag;
                          const obj26 = { type: closure_134_0(closure_134_2[22]).AdCreativeType.QUEST, questId: quest.id };
                          if (tmp75) {
                            tmp75 = undefined === user_status || closure_22;
                            const tmp78 = undefined === user_status || closure_22;
                          }
                          if (tmp75) {
                            c9 = 6;
                            c10 = 1;
                            const obj27 = { value: closure_134_22(), done: false };
                            return obj27;
                          }
                        }
                      }
                      const obj7 = closure_134_0(closure_134_2[16]);
                      config = obj7.questConfigFromServer(creative_content);
                    } else {
                      if (closure_134_0(closure_134_2[22]).AdCreativeType.BOUNTY !== creative_type) {
                        if (closure_134_0(closure_134_2[22]).AdCreativeType.PLAYABLE !== creative_type) {
                          if (closure_134_0(closure_134_2[22]).AdCreativeType.NO_FILL === creative_type) {
                            creative_content = creative1.creative_content;
                            ad_content_id = undefined;
                            if (creative_content != null) {
                              ad_content_id = creative_content.ad_content_id;
                            }
                            c4 = ad_content_id;
                            if (ad_content_id == null) {
                              c4 = null;
                            }
                            noFillAdContentId = c4;
                          }
                        }
                      }
                      const obj4 = closure_134_0(closure_134_2[34]);
                      obj29 = obj4.adCreativeFromServer(creative1);
                    }
                  } else {
                    quest = body.quest;
                    if (null != quest) {
                      const obj34 = closure_134_0(closure_134_2[16]);
                      quest = obj34.questConfigFromServer(quest);
                      obj29 = { type: closure_134_0(closure_134_2[22]).AdCreativeType.QUEST, questId: quest.id };
                      const tmp261 = flag;
                      if (tmp261) {
                        c9 = 7;
                        c10 = 1;
                        const obj30 = { value: closure_134_22(), done: false };
                        return obj30;
                      }
                    }
                  }
                }
              } else if (6 === c9) {
                if (arg0 === 1) {
                  c10 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c8 = 0;
                  c10 = 3;
                  return { value, done: true };
                }
              } else if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else if (arg0 === 2) {
                c8 = 0;
                c10 = 3;
                obj = { value, done: true };
                return obj;
              }
              const obj32 = { type: "QUESTS_FETCH_QUEST_TO_DELIVER_SUCCESS", questWithUserStatus: result1, quest, creative: obj29, isNoFill: creative_type2 === closure_134_0(closure_134_2[22]).AdCreativeType.NO_FILL, noFillAdContentId, adDecisionData: obj33, metadataSealed: body.metadata_sealed, trafficMetadataSealed: body.traffic_metadata_sealed, provenanceMetadataSealed: body.provenance_metadata_sealed, adContext: body.ad_context, responseTtlSeconds: body.response_ttl_seconds, placement, fetchedAt: _null };
              creative_type2 = undefined;
              const dispatch = closure_134_1(closure_134_2[13]).dispatch;
              closure_134_1(closure_134_2[13]);
              if (creative1 != null) {
                creative_type2 = creative1.creative_type;
              }
              const ad_identifiers = body.ad_identifiers;
              let ad_id;
              if (ad_identifiers != null) {
                ad_id = ad_identifiers.ad_id;
              }
              const ad_identifiers2 = body.ad_identifiers;
              obj33 = { ad_id, adset_id, ad_set_id, campaign_id, creative_id, creative_type: creative_type3, decision_id: body.request_id, is_targeted: null != body.ad_identifiers };
              adset_id = undefined;
              if (ad_identifiers2 != null) {
                adset_id = ad_identifiers2.adset_id;
              }
              const ad_identifiers3 = body.ad_identifiers;
              ad_set_id = undefined;
              if (ad_identifiers3 != null) {
                ad_set_id = ad_identifiers3.ad_set_id;
              }
              const ad_identifiers4 = body.ad_identifiers;
              campaign_id = undefined;
              if (ad_identifiers4 != null) {
                campaign_id = ad_identifiers4.campaign_id;
              }
              const ad_identifiers5 = body.ad_identifiers;
              creative_id = undefined;
              if (ad_identifiers5 != null) {
                creative_id = ad_identifiers5.creative_id;
              }
              const ad_identifiers6 = body.ad_identifiers;
              creative_type3 = undefined;
              if (ad_identifiers6 != null) {
                creative_type3 = ad_identifiers6.creative_type;
              }
              dispatch(obj32);
              const _String = String;
              const obj35 = { wasSuccessful: true, adRequestId: String(body.request_id), currentCreative: obj29, currentFetchedAt: _null };
              const recordQuestRequestApiResponse = closure_134_1(closure_134_2[28]).recordQuestRequestApiResponse;
              closure_134_1(closure_134_2[28]);
              const result2 = recordQuestRequestApiResponse(closure_4, obj35);
              const obj12 = closure_134_0(closure_134_2[35]);
              ad_content_id = obj12.getDeliveredAdCreativeId(obj29);
              if (null != obj29) {
                if (null != ad_content_id) {
                  if (placement === closure_134_0(closure_134_2[11]).AdPlacement.DESKTOP_ACCOUNT_PANEL_AREA) {
                    const obj13 = closure_134_1(closure_134_2[36]);
                    obj13.startTracking(ad_content_id, obj29.type);
                  }
                  const obj38 = { quest_id: tmp154, ad_content_id, creative_type: obj29.type, caller_source, ad_request_id: String(body.request_id) };
                  const track = closure_134_1(closure_134_2[37]).track;
                  const QUEST_DECISION_RECEIVED = closure_134_15.QUEST_DECISION_RECEIVED;
                  closure_134_1(closure_134_2[37]);
                  const merged1 = Object.assign(closure_134_1(closure_134_2[38])());
                  tmp154 = null;
                  if (obj29.type === closure_134_0(closure_134_2[22]).AdCreativeType.QUEST) {
                    tmp154 = ad_content_id;
                  }
                  const _String2 = String;
                  track(QUEST_DECISION_RECEIVED, obj38);
                  c8 = 0;
                }
              }
              c8 = 0;
              c10 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
            c10 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp237) {
          if (0 === c8) {
            c10 = 3;
            throw tmp237;
          } else {
            c9 = 2;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _fetchEarnedQuestToDeliver() {
  let fetchingEarnedQuestToDeliverByPlacement;
  obj = _asyncToGenerator(async (content, arg1, arg2) => {
    content = arg1;
    let closure_2 = arg2;
    let c8 = 0;
    let c9 = 0;
    let c7 = 0;
    return (async function(arg0, value, arg2) {
      let obj17;
      let tmp25;
      if (c9 === 2) {
        c9 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let found;
          let closure_4;
          let closure_7;
          let response_ttl_seconds;
          c9 = 2;
          if (0 === c8) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c9 = 3;
              return { value, done: true };
            } else {
              const arr2 = content;
              let prop;
              found = undefined;
              _null = undefined;
              closure_4 = undefined;
              uuid = undefined;
              closure_6 = undefined;
              closure_7 = undefined;
              let quests;
              response_ttl_seconds = undefined;
              map = undefined;
              const tmp66 = closure_2;
              const tmp67 = fetchingEarnedQuestToDeliverByPlacement;
              if (!fetchingEarnedQuestToDeliverByPlacement.isFetchingEarnedQuestToDeliverByPlacement(content)) {
                const earnedQuestForPlacement = tmp67.earnedQuestForPlacement;
                value = earnedQuestForPlacement.get(tmp65);
                prop = undefined;
                if (value != null) {
                  prop = value.earnedDecisionByQuestId;
                }
                found = arr2.filter((item) => {
                  let value;
                  obj = closure_1_1;
                  if (closure_1_1 != null) {
                    value = obj.get(item);
                  }
                  const obj2 = content(closure_2_2[24]);
                  return !obj2.earnedDecisionIsValid(value);
                });
                if (0 !== found.length) {
                  const _Date = Date;
                  _null = Date.now();
                  const obj14 = EarnedDecisionRoundtripTrackerDefault;
                  closure_4 = obj14.recordEarnedRequestAttempt(tmp66);
                  const obj4 = { type: "QUESTS_FETCH_EARNED_QUEST_TO_DELIVER_BEGIN", content };
                  const obj15 = DispatcherDefault;
                  obj15.dispatch(obj4);
                  c7 = 1;
                  c8 = 2;
                  c9 = 1;
                  const obj5 = { value: obj17.getSession(), done: false };
                  obj17 = SessionHeartbeatScheduler;
                  return obj5;
                }
              }
            }
          } else if (1 === c8) {
            c7 = 0;
            let closure_11 = closure_6;
            const obj7 = { wasSuccessful: false, fetchedAt: _null };
            const obj6 = closure_133_1(closure_133_2[39]);
            const result = obj6.recordEarnedRequestApiResponse(closure_4, obj7);
            get = closure_133_1(closure_133_2[13]).dispatch;
            const self = this;
            const self2 = this;
            const obj8 = { type: "QUESTS_FETCH_EARNED_QUEST_TO_DELIVER_FAILURE", error: tmp25, content };
            closure_133_1(closure_133_2[13]);
            tmp25 = new closure_133_1(closure_133_2[14])(closure_11);
            const value2 = get(obj8);
          } else if (2 === c8) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 0;
              c9 = 3;
              return { value, done: true };
            } else {
              closure_6 = found.join(",");
              const HTTP = closure_133_0(closure_133_2[12]).HTTP;
              get = HTTP.get;
              uuid = undefined;
              const QUEST_EARNED_DECISION = closure_133_16.QUEST_EARNED_DECISION;
              const tmp63 = closure_6;
              const tmp64 = content;
              if (uuid != null) {
                uuid = uuid.uuid;
              }
              const obj10 = { url: QUEST_EARNED_DECISION(tmp63, tmp64, uuid), rejectWithError: false };
              get = get(obj10);
              c8 = 3;
              c9 = 1;
              return { value: get, done: false };
            }
          } else if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 0;
            c9 = 3;
            return { value, done: true };
          } else {
            closure_7 = value;
            quests = closure_7.body.quests;
            response_ttl_seconds = closure_7.body.response_ttl_seconds;
            const _Map = Map;
            const self3 = this;
            const self4 = this;
            map = new Map(found.map((item) => {
              let tmp;
              if (closure_1_8 != null) {
                tmp = closure_1_8[item];
              }
              const items = [item, ];
              let tmp2 = null;
              if (null != tmp) {
                tmp2 = null;
                obj = content(closure_2[16]);
                if (obj.isQuestWithKnownConfigVersion(tmp)) {
                  tmp2 = tmp;
                }
              }
              items[1] = tmp2;
              return items;
            }));
            const obj16 = { type: "QUESTS_FETCH_EARNED_QUEST_TO_DELIVER_SUCCESS", serverQuests: map, content, fetchedAt: _null, responseTtlSeconds: response_ttl_seconds };
            const obj12 = closure_133_1(closure_133_2[13]);
            obj12.dispatch(obj16);
            get = closure_4;
            const request_id = closure_7.body.request_id;
            _null = request_id;
            const recordEarnedRequestApiResponse = closure_133_1(closure_133_2[39]).recordEarnedRequestApiResponse;
            closure_133_1(closure_133_2[39]);
            if (request_id == null) {
              _null = null;
            }
            obj = { wasSuccessful: true, requestId: _null, fetchedAt: _null };
            const result1 = recordEarnedRequestApiResponse(get, obj);
            c7 = 0;
          }
          c9 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp31) {
          closure_6 = tmp31;
          if (0 === c7) {
            c9 = 3;
            throw tmp31;
          } else {
            c8 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _updateVideoProgress() {
  obj = _asyncToGenerator(async (quest_id, timestamp) => {
    let c4 = 0;
    let c3 = 0;
    return (async function(arg0, value) {
      let obj4;
      let obj5;
      let obj6;
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c3 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              return { value, done: true };
            } else {
              const request = { url: closure_2_16.QUESTS_VIDEO_PROGRESS(quest_id), body: obj4, trackedActionData: obj5, rejectWithError: false };
              const post = TrackedHTTPUtilsDefault.post;
              TrackedHTTPUtilsDefault;
              obj4 = { timestamp };
              obj5 = { event: discord_common_AnalyticsUtils.NetworkActionNames.QUEST_VIDEO_PROGRESS, properties: obj6 };
              const _Error = Error;
              const self = this;
              const self2 = this;
              obj6 = { quest_id, timestamp_sec: timestamp.toString(), stack_trace };
              const error = new Error();
              const stack = error.stack;
              stack_trace = stack;
              if (stack == null) {
                stack_trace = "";
              }
              c4 = 1;
              c3 = 1;
              const obj7 = { value: post(request), done: false };
              return obj7;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            return { value, done: true };
          } else {
            c3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp5) {
          c3 = 3;
          throw tmp5;
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _fetchVideoTranscript() {
  obj = _asyncToGenerator(async (arg0) => {
    let closure_2;
    const user = arg0;
    let closure_1 = arg1;
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    const iter = (async (arg0, value) => {
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let questAsset;
          let flag;
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              text = tmp;
              questAsset = tmp4;
              flag = closure_1;
              if (closure_1 === undefined) {
                flag = false;
              }
              questAsset = undefined;
              text = undefined;
              c6 = 1;
              c7 = 1;
              return { value: "format", done: null };
            }
          } else {
            if (1 === c6) {
              if (arg0 === 1) {
                c7 = 3;
                throw value;
              } else if (arg0 === 2) {
                c7 = 3;
                return { value, done: true };
              } else {
                const obj15 = closure_131_0(closure_131_2[40]);
                questAsset = obj15.getQuestAsset(user, closure_131_0(closure_131_2[40]).QuestAssetType.VIDEO_PLAYER_TRANSCRIPT, undefined, flag);
                if (null != questAsset) {
                  const state = closure_131_10.getState();
                  const obj4 = { questId: user.id, fetchStatus: closure_131_11.FETCHING };
                  state.setTranscriptAsset(obj4);
                  c5 = 1;
                  const HTTP = closure_131_0(closure_131_2[12]).HTTP;
                  c6 = 3;
                  c7 = 1;
                  const obj5 = { url: questAsset.url, rejectWithError: true };
                  const obj6 = { value: HTTP.get(obj5), done: false };
                  return obj6;
                } else {
                  const state1 = closure_131_10.getState();
                  const obj7 = { questId: user.id, fetchStatus: closure_131_11.FAILURE };
                  state1.setTranscriptAsset(obj7);
                }
              }
            } else if (2 === c6) {
              c5 = 0;
              const state2 = closure_131_10.getState();
              const obj8 = { questId: user.id, fetchStatus: closure_131_11.FAILURE };
              state2.setTranscriptAsset(obj8);
            } else if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              c7 = 3;
              return { value, done: true };
            } else {
              text = value;
              const state3 = closure_131_10.getState();
              const obj10 = { questId: user.id, fetchStatus: closure_131_11.SUCCESS, text: text.text, url: questAsset.url };
              state3.setTranscriptAsset(obj10);
              c5 = 0;
            }
            c7 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp38) {
          closure_4 = tmp38;
          if (0 === c5) {
            c7 = 3;
            throw tmp38;
          } else {
            c6 = 2;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _fetchQuest() {
  obj = _asyncToGenerator(async (arg0) => {
    let body = arg0;
    let c3 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp;
              closure_1 = tmp4;
              body = undefined;
              const HTTP = HTTPUtils.HTTP;
              const get = HTTP.get;
              c3 = 1;
              c4 = 1;
              const obj4 = { url: closure_2_16.QUEST(body), rejectWithError: false };
              const obj5 = { value: get(obj4), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            return { value, done: true };
          } else {
            body = value;
            c4 = 3;
            const obj7 = { value: obj.questConfigFromServer(body.body), done: true };
            obj = closure_130_0(closure_130_2[16]);
            return obj7;
          }
        } catch (tmp14) {
          c4 = 3;
          throw tmp14;
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _fetchQuestPreview() {
  let fetchingQuestPreview;
  obj = _asyncToGenerator(async (questId) => {
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async function(arg0, value) {
      let obj2;
      let tmp25;
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp;
              body = undefined;
              if (!fetchingQuestPreview.isFetchingQuestPreview(questId)) {
                const obj6 = { type: "QUESTS_FETCH_PREVIEW_BEGIN", questId };
                const obj5 = DispatcherDefault;
                obj5.dispatch(obj6);
                c4 = 1;
                const HTTP = HTTPUtils.HTTP;
                const get = HTTP.get;
                c5 = 2;
                c6 = 1;
                const obj7 = { url: closure_2_16.QUEST_PREVIEW(questId), rejectWithError: false };
                const obj8 = { value: get(obj7), done: false };
                return obj8;
              }
            }
          } else if (1 === c5) {
            c4 = 0;
            closure_2 = closure_3;
            const obj9 = { type: "QUESTS_FETCH_PREVIEW_FAILURE", error: tmp25, questId };
            const dispatch2 = closure_130_1(closure_130_2[13]).dispatch;
            const self = this;
            const self2 = this;
            closure_130_1(closure_130_2[13]);
            tmp25 = new closure_130_1(closure_130_2[14])(closure_2);
            dispatch2(obj9);
            throw closure_2;
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            return { value, done: true };
          } else {
            body = value;
            obj = { type: "QUESTS_FETCH_PREVIEW_SUCCESS", questId, quest: obj2.questWithUserStatusFromServer(body.body) };
            const dispatch = closure_130_1(closure_130_2[13]).dispatch;
            closure_130_1(closure_130_2[13]);
            obj2 = closure_130_0(closure_130_2[16]);
            dispatch(obj);
            c4 = 0;
          }
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp36) {
          closure_3 = tmp36;
          if (0 === c4) {
            c6 = 3;
            throw tmp36;
          } else {
            c5 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _fetchQuestHomeHero() {
  let constants;
  let fetchingAdToDeliverByPlacement;
  obj = _asyncToGenerator(async function(arg0, value) {
    let ad_context;
    let ad_identifiers1;
    let ad_set_id;
    let campaign_id;
    let closure_3;
    let creative_id;
    let creative_type1;
    let metadata_sealed;
    let obj16;
    let obj21;
    let prop;
    let prop1;
    let response_ttl_seconds;
    let tmp85;
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c5;
      try {
        let fetchedAt;
        let dispatch;
        let tmp;
        let uRLSearchParams;
        let body;
        let closure_6;
        let creative_type;
        let questHomeHero;
        let QUEST_HOME_BANNER_DESKTOP;
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            fetchedAt = undefined;
            dispatch = undefined;
            tmp = undefined;
            uRLSearchParams = undefined;
            body = undefined;
            closure_6 = undefined;
            creative_type = undefined;
            questHomeHero = undefined;
            QUEST_HOME_BANNER_DESKTOP = QuestTypes.AdPlacement.QUEST_HOME_BANNER_DESKTOP;
            if (!fetchingAdToDeliverByPlacement.isFetchingAdToDeliverByPlacement(QUEST_HOME_BANNER_DESKTOP)) {
              if (fetchingAdToDeliverByPlacement.canRefreshAd(QUEST_HOME_BANNER_DESKTOP)) {
                const QuestHomeHeroSharedAdRefreshExperiment = QuestHomeHeroSharedAdRefreshExperiment2.QuestHomeHeroSharedAdRefreshExperiment;
                const obj4 = { location: constants.QUEST_HOME_HERO };
                if (QuestHomeHeroSharedAdRefreshExperiment.getConfig(obj4, { autoTrackExposure: false }).enabled) {
                  const obj14 = DiscordAppStateDefault;
                  c7 = 3;
                  return { value: "IconComponent", done: "IconComponent" };
                } else {
                  const lastFetchedQuestHomeHero = obj22.getLastFetchedQuestHomeHero();
                  if (null != lastFetchedQuestHomeHero) {
                    const _Date2 = Date;
                    if (Date.now() - lastFetchedQuestHomeHero <= closure_2_45) {
                      c7 = 3;
                      return { value: "IconComponent", done: "IconComponent" };
                    }
                  }
                }
                const _Date = Date;
                fetchedAt = Date.now();
                const obj5 = { type: "QUESTS_FETCH_QUEST_HOME_HERO_BEGIN", placement: QUEST_HOME_BANNER_DESKTOP };
                const obj15 = DispatcherDefault;
                obj15.dispatch(obj5);
                c5 = 1;
                const obj17 = SessionHeartbeatScheduler;
                dispatch = obj17.getSession();
                c6 = 2;
                c7 = 1;
                const obj6 = { value: dispatch, done: false };
                return obj6;
              }
            }
          }
        } else if (1 === c6) {
          c5 = 0;
          let closure_9 = closure_4;
          const obj7 = { type: "QUESTS_FETCH_QUEST_HOME_HERO_FAILURE", error: tmp85, placement: QUEST_HOME_BANNER_DESKTOP };
          const dispatch2 = closure_131_1(closure_131_2[13]).dispatch;
          const self = this;
          const self2 = this;
          const tmp81 = closure_131_1(closure_131_2[13]);
          tmp85 = new closure_131_1(closure_131_2[14])(closure_9);
          dispatch = dispatch2(obj7);
          throw closure_9;
        } else if (2 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            const obj9 = closure_131_0(closure_131_2[30]);
            dispatch = obj9.getOrRefreshAdSession();
            c6 = 3;
            c7 = 1;
            const obj10 = { value: dispatch, done: false };
            return obj10;
          }
        } else if (3 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            const obj11 = { value, done: true };
            return obj11;
          } else {
            tmp = value;
            const _URLSearchParams = URLSearchParams;
            const obj12 = { placement: String(QUEST_HOME_BANNER_DESKTOP), num_decisions_requested: "1" };
            const _String = String;
            const self3 = this;
            const self4 = this;
            uRLSearchParams = new URLSearchParams(obj12);
            let uuid;
            if (dispatch != null) {
              uuid = dispatch.uuid;
            }
            if (null != uuid) {
              uRLSearchParams.append("client_heartbeat_session_id", dispatch.uuid);
            }
            if (null != tmp.uuid) {
              uRLSearchParams.append("client_ad_session_id", tmp.uuid);
            }
            const HTTP = closure_131_0(closure_131_2[12]).HTTP;
            const obj13 = { url: "" + closure_131_16.QUESTS_GET_DECISIONS + "?" + uRLSearchParams.toString(), rejectWithError: false, context: obj16 };
            const get = HTTP.get;
            const _HermesInternal = HermesInternal;
            obj16 = { connection_type: closure_131_7.getType() };
            dispatch = get(obj13);
            c6 = 4;
            c7 = 1;
            const obj18 = { value: dispatch, done: false };
            return obj18;
          }
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          c7 = 3;
          const obj19 = { value, done: true };
          return obj19;
        } else {
          body = value.body;
          dispatch = body.decisions;
          let first;
          if (dispatch != null) {
            first = dispatch[0];
          }
          let c0 = first;
          if (first == null) {
            c0 = null;
          }
          closure_6 = c0;
          dispatch = closure_6;
          let creative;
          if (closure_6 != null) {
            creative = dispatch.creative;
          }
          let c1 = creative;
          if (creative == null) {
            c1 = null;
          }
          dispatch = c1;
          creative_type = c1;
          questHomeHero = null;
          let tmp11 = null != creative_type;
          if (tmp11) {
            creative_type = creative_type.creative_type;
            tmp11 = creative_type === closure_131_0(closure_131_2[22]).AdCreativeType.QUEST_HOME_HERO;
          }
          if (tmp11) {
            obj = closure_131_0(closure_131_2[44]);
            questHomeHero = obj.questHomeHeroFromServer(creative_type);
          }
          dispatch = closure_131_1(closure_131_2[13]).dispatch;
          const obj20 = { type: "QUESTS_FETCH_QUEST_HOME_HERO_SUCCESS", questHomeHero, adDecisionData: obj21, metadataSealed: metadata_sealed, trafficMetadataSealed: prop, provenanceMetadataSealed: prop1, adContext: ad_context, responseTtlSeconds: response_ttl_seconds, placement: QUEST_HOME_BANNER_DESKTOP, fetchedAt };
          let ad_id;
          const tmp25 = closure_131_1(closure_131_2[13]);
          if (closure_6 != null) {
            const ad_identifiers = closure_6.ad_identifiers;
            if (ad_identifiers != null) {
              ad_id = ad_identifiers.ad_id;
            }
          }
          obj21 = { ad_id, ad_set_id, campaign_id, creative_id, creative_type: creative_type1, decision_id: body.request_id, is_targeted: null != ad_identifiers1 };
          ad_set_id = undefined;
          if (closure_6 != null) {
            const ad_identifiers2 = closure_6.ad_identifiers;
            if (ad_identifiers2 != null) {
              ad_set_id = ad_identifiers2.ad_set_id;
            }
          }
          campaign_id = undefined;
          if (closure_6 != null) {
            const ad_identifiers3 = closure_6.ad_identifiers;
            if (ad_identifiers3 != null) {
              campaign_id = ad_identifiers3.campaign_id;
            }
          }
          creative_id = undefined;
          if (closure_6 != null) {
            const ad_identifiers4 = closure_6.ad_identifiers;
            if (ad_identifiers4 != null) {
              creative_id = ad_identifiers4.creative_id;
            }
          }
          creative_type1 = undefined;
          if (closure_6 != null) {
            const ad_identifiers5 = closure_6.ad_identifiers;
            if (ad_identifiers5 != null) {
              creative_type1 = ad_identifiers5.creative_type;
            }
          }
          ad_identifiers1 = undefined;
          if (closure_6 != null) {
            ad_identifiers1 = closure_6.ad_identifiers;
          }
          metadata_sealed = undefined;
          if (closure_6 != null) {
            metadata_sealed = closure_6.metadata_sealed;
          }
          prop = undefined;
          if (closure_6 != null) {
            prop = closure_6.traffic_metadata_sealed;
          }
          prop1 = undefined;
          if (closure_6 != null) {
            prop1 = closure_6.provenance_metadata_sealed;
          }
          ad_context = undefined;
          if (closure_6 != null) {
            ad_context = closure_6.ad_context;
          }
          response_ttl_seconds = undefined;
          if (closure_6 != null) {
            response_ttl_seconds = closure_6.response_ttl_seconds;
          }
          dispatch(obj20);
          c5 = 0;
        }
        c7 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp100) {
        closure_4 = tmp100;
        if (0 === c5) {
          c7 = 3;
          throw tmp100;
        } else {
          c6 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _fetchQuestHomeHeroPreview() {
  let constants;
  obj = _asyncToGenerator(async function(arg0, value) {
    let ad_context;
    let ad_identifiers1;
    let ad_set_id;
    let campaign_id;
    let creative_id;
    let metadata_sealed;
    let obj11;
    let prop;
    let prop1;
    let response_ttl_seconds;
    let tmp64;
    let closure_0 = arg0;
    if (c8 === 2) {
      c8 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c6;
      let questHomeHero;
      try {
        let body;
        let dispatch;
        let creative_type;
        let QUEST_HOME_BANNER_DESKTOP;
        let fetchedAt;
        c8 = 2;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            body = undefined;
            dispatch = undefined;
            creative_type = undefined;
            questHomeHero = undefined;
            QUEST_HOME_BANNER_DESKTOP = QuestTypes.AdPlacement.QUEST_HOME_BANNER_DESKTOP;
            const _Date = Date;
            fetchedAt = Date.now();
            const obj4 = { type: "QUESTS_FETCH_QUEST_HOME_HERO_BEGIN", placement: QUEST_HOME_BANNER_DESKTOP };
            const obj9 = DispatcherDefault;
            obj9.dispatch(obj4);
            c6 = 1;
            const _URLSearchParams = URLSearchParams;
            const items = ["ad_creative_ids", closure_0];
            const items1 = [items, ];
            const _String = String;
            const items2 = ["placement", String(QUEST_HOME_BANNER_DESKTOP)];
            items1[1] = items2;
            const self3 = this;
            const self4 = this;
            const str4 = new URLSearchParams(items1);
            const HTTP = HTTPUtils.HTTP;
            const obj5 = { url: "" + constants.QUESTS_CREATIVE_PREVIEW + "?" + str4.toString(), rejectWithError: false };
            const get = HTTP.get;
            const _HermesInternal = HermesInternal;
            c7 = 2;
            c8 = 1;
            const obj6 = { value: get(obj5), done: false };
            return obj6;
          }
        } else if (1 === tmp4) {
          c6 = 0;
          let closure_6 = questHomeHero;
          dispatch = closure_132_1(closure_132_2[13]).dispatch;
          const obj7 = { type: "QUESTS_FETCH_QUEST_HOME_HERO_FAILURE", error: tmp64, placement: QUEST_HOME_BANNER_DESKTOP };
          const self = this;
          const self2 = this;
          const tmp60 = closure_132_1(closure_132_2[13]);
          tmp64 = new closure_132_1(closure_132_2[14])(closure_6);
          dispatch(obj7);
          throw closure_6;
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 0;
          c8 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else {
          body = value.body;
          const decisions = body.decisions;
          dispatch = decisions == null;
          let first;
          if (!dispatch) {
            first = decisions[0];
          }
          let c1 = first;
          if (first == null) {
            c1 = null;
          }
          dispatch = c1;
          dispatch = dispatch == null;
          let creative;
          if (!dispatch) {
            creative = dispatch.creative;
          }
          let c2 = creative;
          if (creative == null) {
            c2 = null;
          }
          creative_type = c2;
          questHomeHero = null;
          const tmp12 = null != creative_type && creative_type.creative_type === closure_132_0(closure_132_2[22]).AdCreativeType.QUEST_HOME_HERO;
          if (tmp12) {
            obj = closure_132_0(closure_132_2[44]);
            questHomeHero = obj.questHomeHeroFromServer(creative_type);
          }
          dispatch = closure_132_1(closure_132_2[13]);
          const obj10 = { type: "QUESTS_FETCH_QUEST_HOME_HERO_SUCCESS", questHomeHero, adDecisionData: obj11, metadataSealed: metadata_sealed, trafficMetadataSealed: prop, provenanceMetadataSealed: prop1, adContext: ad_context, responseTtlSeconds: response_ttl_seconds, placement: QUEST_HOME_BANNER_DESKTOP, fetchedAt };
          let ad_id;
          const dispatch2 = dispatch.dispatch;
          if (dispatch != null) {
            const ad_identifiers = dispatch.ad_identifiers;
            if (ad_identifiers != null) {
              ad_id = ad_identifiers.ad_id;
            }
          }
          obj11 = { ad_id, ad_set_id, campaign_id, creative_id, creative_type, decision_id: body.request_id, is_targeted: null != ad_identifiers1 };
          ad_set_id = undefined;
          if (dispatch != null) {
            const ad_identifiers2 = dispatch.ad_identifiers;
            if (ad_identifiers2 != null) {
              ad_set_id = ad_identifiers2.ad_set_id;
            }
          }
          campaign_id = undefined;
          if (dispatch != null) {
            const ad_identifiers3 = dispatch.ad_identifiers;
            if (ad_identifiers3 != null) {
              campaign_id = ad_identifiers3.campaign_id;
            }
          }
          creative_id = undefined;
          if (dispatch != null) {
            const ad_identifiers4 = dispatch.ad_identifiers;
            if (ad_identifiers4 != null) {
              creative_id = ad_identifiers4.creative_id;
            }
          }
          creative_type = undefined;
          if (dispatch != null) {
            const ad_identifiers5 = dispatch.ad_identifiers;
            if (ad_identifiers5 != null) {
              creative_type = ad_identifiers5.creative_type;
            }
          }
          ad_identifiers1 = undefined;
          if (dispatch != null) {
            ad_identifiers1 = dispatch.ad_identifiers;
          }
          metadata_sealed = undefined;
          if (dispatch != null) {
            metadata_sealed = dispatch.metadata_sealed;
          }
          prop = undefined;
          if (dispatch != null) {
            prop = dispatch.traffic_metadata_sealed;
          }
          prop1 = undefined;
          if (dispatch != null) {
            prop1 = dispatch.provenance_metadata_sealed;
          }
          ad_context = undefined;
          if (dispatch != null) {
            ad_context = dispatch.ad_context;
          }
          response_ttl_seconds = undefined;
          if (dispatch != null) {
            response_ttl_seconds = dispatch.response_ttl_seconds;
          }
          dispatch2(obj10);
          c6 = 0;
          c8 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp69) {
        questHomeHero = tmp69;
        if (0 === c6) {
          c8 = 3;
          throw tmp69;
        } else {
          c7 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
function claimQuestSeriesReward(id, arg1) {
  function trackClaimQuestSeriesReward() {
    return obj(...arguments);
  }
  obj = map1;
  const value = map1.get(id.id);
  if (null != value) {
    return value;
  } else {
    const tmp3 = trackClaimQuestSeriesReward(id.id, arg1);
    const result = obj.set(id.id, tmp3);
    return tmp3;
  }
}
obj = function _claimRewardModalReward() {
  obj = _asyncToGenerator(async (value, arg1, arg2, arg3) => {
    let closure_4;
    let closure_1 = arg1;
    let closure_2 = arg2;
    let closure_3 = arg3;
    let c5 = 0;
    let c6 = 0;
    return (async function(arg0, value, arg2, arg3) {
      if (null == closure_3) {
        return claimQuestReward(tmp19, tmp20, tmp21);
      }
      value = await claimQuestSeriesReward(tmp22, QuestTypes.QuestContent.QUEST_HOME_HERO);
      if (value.errors.length > 0) {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error = new Error("Failed to claim quest series reward");
        throw error;
      }
      return value;
    })();
  });
  return obj(...arguments);
};
obj = function _trackClaimQuestSeriesReward() {
  obj = _asyncToGenerator(async (arg0, value) => {
    function performClaimQuestSeriesReward() {
      return closure_1_52(...arguments);
    }
    let closure_0 = arg0;
    let closure_1 = value;
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c5;
      try {
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_3 = tmp;
            let closure_2 = tmp4;
            c5 = 1;
            c6 = 2;
            c7 = 1;
            const obj4 = { value: performClaimQuestSeriesReward(closure_0, closure_1), done: false };
            return obj4;
          }
        } else if (1 === c6) {
          c5 = 0;
          closure_131_48.delete(closure_0);
          throw closure_4;
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          closure_131_48.delete(closure_0);
          c7 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          c5 = 0;
          closure_131_48.delete(closure_0);
          c7 = 3;
          obj = { value, done: true };
          return obj;
        }
      } catch (tmp24) {
        closure_4 = tmp24;
        if (0 === c5) {
          c7 = 3;
          throw tmp24;
        } else {
          c6 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _performClaimQuestSeriesReward() {
  obj = _asyncToGenerator(async (heroId, arg1) => {
    let closure_4;
    let closure_1 = arg1;
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    return (async function(arg0, value) {
      let obj10;
      let obj22;
      let tmp21;
      let tmp24;
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let adMetadataSealed;
        try {
          let adTrafficMetadataSealed;
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              uuid = undefined;
              uuid2 = undefined;
              adMetadataSealed = undefined;
              adTrafficMetadataSealed = undefined;
              body = undefined;
              value = undefined;
              error = undefined;
              const obj5 = { type: "QUEST_SERIES_CLAIM_REWARD_BEGIN", heroId };
              const obj20 = DispatcherDefault;
              obj20.dispatch(obj5);
              c5 = 1;
              c6 = 2;
              c7 = 1;
              const obj6 = { value: obj22.getSession(), done: false };
              obj22 = SessionHeartbeatScheduler;
              return obj6;
            }
          } else if (1 === c6) {
            c5 = 0;
            let closure_9 = adMetadataSealed;
            const self = this;
            const self2 = this;
            error = new closure_131_1(closure_131_2[14])(closure_9);
            const obj7 = { type: "QUEST_SERIES_CLAIM_REWARD_FAILURE", heroId, error };
            const tmp36 = new closure_131_1(closure_131_2[14])(closure_9);
            const obj9 = closure_131_1(closure_131_2[13]);
            obj9.dispatch(obj7);
            throw error;
          } else if (2 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              c7 = 3;
              return { value, done: true };
            } else {
              uuid = value;
              const obj15 = closure_131_0(closure_131_2[30]);
              uuid2 = obj15.getOrRefreshAdSession();
              const obj16 = closure_131_0(closure_131_2[24]);
              adMetadataSealed = obj16.getAdMetadataSealed(closure_1, heroId);
              const obj17 = closure_131_0(closure_131_2[24]);
              adTrafficMetadataSealed = obj17.getAdTrafficMetadataSealed(closure_1, undefined, heroId);
              const HTTP = closure_131_0(closure_131_2[12]).HTTP;
              const request = { url: closure_131_16.QUESTS_CREATIVES_CLAIM_REWARD(heroId), body: obj10, rejectWithError: false };
              const post = HTTP.post;
              obj10 = { ad_creative_type: closure_131_0(closure_131_2[22]).AdCreativeType.QUEST_HOME_HERO, decision_metadata_sealed: tmp21, traffic_metadata_sealed: tmp24, client_ad_session_id: uuid2.uuid, client_heartbeat_session_id: uuid };
              tmp21 = null;
              if (null != adMetadataSealed) {
                tmp21 = adMetadataSealed;
              }
              tmp24 = null;
              if (null != adTrafficMetadataSealed) {
                tmp24 = adTrafficMetadataSealed;
              }
              uuid = undefined;
              if (uuid != null) {
                uuid = uuid.uuid;
              }
              c6 = 3;
              c7 = 1;
              const obj11 = { value: post(request), done: false };
              return obj11;
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            return { value, done: true };
          } else {
            body = value;
            const obj14 = closure_131_0(closure_131_2[16]);
            value = obj14.questsEntitlementsFromServer(body.body);
            if (0 === value.errors.length) {
              const obj13 = { type: "QUEST_SERIES_CLAIM_REWARD_SUCCESS", heroId, entitlements: value };
              const obj3 = closure_131_1(closure_131_2[13]);
              obj3.dispatch(obj13);
            } else {
              const obj18 = { type: "QUEST_SERIES_CLAIM_REWARD_FAILURE", heroId, error: value.errors };
              obj = closure_131_1(closure_131_2[13]);
              obj.dispatch(obj18);
            }
            c5 = 0;
            c7 = 3;
            return { value, done: true };
          }
        } catch (tmp44) {
          adMetadataSealed = tmp44;
          if (0 === c5) {
            c7 = 3;
            throw tmp44;
          } else {
            c6 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
const getVisibleGuildIdsMethod = SidebarVisibilityMethodStore.getVisibleGuildIdsMethod;
const FetchStatus = VideoQuestUIStore2.FetchStatus;
({ EMPTY_AD_DECISION_DATA: closure_12, ORBS_INTRO_QUEST_ID: map1, QuestsExperimentLocations: closure_14 } = QuestConstants);
({ AnalyticEvents: closure_15, Endpoints: closure_16 } = Constants);
let tmp4 = new LoggerDefault("QuestActionCreators");
let closure_17 = tmp4;
let items = [QuestTypes.QuestContent.QUEST_BAR, QuestTypes.QuestContent.QUEST_BAR_V2, QuestTypes.QuestContent.QUEST_BAR_MOBILE];
new Set(items);
obj = { SUCCESS: "success", UNKNOWN_ERROR: "unknown_error", PREVIOUS_IN_FLIGHT_REQUEST: "previous_in_flight_request" };
let map = new Map();
let closure_45 = 5 * DurationsDefault.Millis.MINUTE;
map1 = new Map();
let result = size.fileFinishedImporting("modules/quests/QuestActionCreators.tsx");

export function manuallyStartConsoleQuest() {
  return obj(...arguments);
}
export function manualStopConsoleQuest() {
  return obj(...arguments);
}
export function resetRecentQuestCompletions() {
  return obj(...arguments);
}
export { fetchCurrentQuests };
export function sendHeartbeat() {
  return obj(...arguments);
}
export const QuestEnrollmentResultType = obj;
export function enrollInQuest() {
  return obj(...arguments);
}
export function checkInPlatformQuest() {
  return obj(...arguments);
}
export { claimQuestReward };
export function fetchQuestRewardCode() {
  return obj(...arguments);
}
export function dismissQuestContent() {
  return obj(...arguments);
}
export function dismissProgressTrackingFailureNotice(streamKey) {
  obj = DispatcherDefault;
  const obj2 = { type: "QUESTS_DISMISS_PROGRESS_TRACKING_FAILURE_NOTICE", streamKey };
  obj.dispatch(obj2);
}
export function completeQuestPreview() {
  return obj(...arguments);
}
export function resetQuestPreviewStatus() {
  return obj(...arguments);
}
export function resetQuestSeriesRewardPreviewStatus() {
  return obj(...arguments);
}
export function resetQuestDismissibilityStatus() {
  return obj(...arguments);
}
export function overrideQuestForPlacement(placement, questId) {
  obj = DispatcherDefault;
  const obj2 = { type: "QUESTS_PREVIEW_OVERRIDE", placement, questId };
  obj.dispatch(obj2);
}
export function selectTaskPlatform(id, platform) {
  obj = DispatcherDefault;
  const obj2 = { type: "QUESTS_SELECT_TASK_PLATFORM", questId: id, platform };
  obj.dispatch(obj2);
}
export function questsVisibleMobileMessagesChanged(payload) {
  const action = { type: "QUESTS_VISIBLE_MOBILE_MESSAGES_CHANGED", payload };
  obj = DispatcherDefault;
  obj.dispatch(action);
}
export function fetchClaimedQuests() {
  return obj(...arguments);
}
export function updateOptimisticProgress(id, taskType, currentTime) {
  obj = DispatcherDefault;
  const obj2 = { type: "QUESTS_UPDATE_OPTIMISTIC_PROGRESS", questId: id, taskEventName: taskType, progress: currentTime };
  obj.dispatch(obj2);
}
export function resetOptimisticProgress(questId) {
  obj = DispatcherDefault;
  const obj2 = { type: "QUESTS_RESET_OPTIMISTIC_PROGRESS", questId };
  obj.dispatch(obj2);
}
export function fetchQuestToDeliver() {
  return obj(...arguments);
}
export const clearQuestAdDecision = AdDeliveryActionCreators.clearQuestAdDecision;
export function fetchEarnedQuestToDeliver() {
  return obj(...arguments);
}
export function updatePrevRestingQuestDockMode(mode) {
  obj = DispatcherDefault;
  const obj2 = { type: "QUESTS_PREV_RESTING_QUEST_DOCK_MODE_UPDATE", mode };
  obj.dispatch(obj2);
}
export function updateVideoProgress() {
  return obj(...arguments);
}
export function fetchVideoTranscript() {
  return obj(...arguments);
}
export function updateQuestDockVisibilityEligibility(isEligibleToBeVisible) {
  isEligibleToBeVisible = isEligibleToBeVisible.isEligibleToBeVisible;
  obj = DispatcherDefault;
  obj.dispatch({ type: "QUESTS_DOCK_VISIBILITY_ELIGIBILITY_UPDATE", isEligibleToBeVisible });
}
export function updateQuestDockExpandedOnScreen(isExpandedOnScreen) {
  isExpandedOnScreen = isExpandedOnScreen.isExpandedOnScreen;
  obj = DispatcherDefault;
  obj.dispatch({ type: "QUESTS_DOCK_EXPANDED_ON_SCREEN_UPDATE", isExpandedOnScreen });
}
export function fetchQuest() {
  return obj(...arguments);
}
export function fetchQuestPreview() {
  return obj(...arguments);
}
export function fetchQuestHomeHero() {
  return obj(...arguments);
}
export function fetchQuestHomeHeroPreview() {
  return obj(...arguments);
}
export { claimQuestSeriesReward };
export function claimRewardModalReward() {
  return obj(...arguments);
}
export function dismissQuestActivityModal(id) {
  obj = DispatcherDefault;
  const obj2 = { type: "UNENROLLED_ACTIVITY_QUEST_DISMISS", questId: id };
  obj.dispatch(obj2);
}
export function setAutoEnroll(autoEnroll) {
  obj = DispatcherDefault;
  const obj2 = { type: "UNENROLLED_ACTIVITY_QUEST_AUTO_ENROLL", autoEnroll };
  obj.dispatch(obj2);
}
export function markAdContentSeen(QUEST, items) {
  obj = DispatcherDefault;
  const obj2 = { type: "AD_CONTENT_MARK_SEEN", adCreativeType: QUEST, contentIds: items };
  obj.dispatch(obj2);
}
export function markAdContentUnseen(QUEST, items) {
  obj = DispatcherDefault;
  const obj2 = { type: "AD_CONTENT_MARK_UNSEEN", adCreativeType: QUEST, contentIds: items };
  obj.dispatch(obj2);
}
export function markQuestDiscovered(questId) {
  obj = DispatcherDefault;
  const obj2 = { type: "QUESTS_MARK_DISCOVERED", questId };
  obj.dispatch(obj2);
}
