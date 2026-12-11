// Module ID: 9735
// Function ID: 9736
// Name: AnalyticsActions
// Dependencies: [5, 9736, 1363, 9696, 1071, 6072, 9738, 9740, 9741, 9743, 9746, 6113, 5621, 1258, 9747, 9752, 1381, 1271, 9833, 6109, 2]
// Exports: createAppStoreOverlayCarouselScrollTracker, getAdSessionProperties, getAppStoreOverlayStoreAppIds, trackAdContentAppStoreOverlayEvent, trackAdContentClicked, trackAdContentQuestBarOrDockModeChange, trackAdContentRenderingFailure, trackAppStoreOverlayCarouselScroll, trackAppStoreOverlayEvent, trackBountyCarouselEmptyStateViewed, trackBountyVerticalScroll, trackQuestContentClicked, trackQuestContentQuestBarOrDockModeChange, trackQuestContentRenderingFailure, trackQuestEmbedFallbackViewed, trackQuestHomeCarouselScroll, trackQuestHomeOrbShopCarouselScroll, trackQuestHomeOrbShopCarouselViewed, trackQuestHomeSearchClosed, trackQuestHomeSearchEntered, trackQuestHomeSearchQuerySubmitted

// Module 9735 (AnalyticsActions)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5621 */;
import QuestTypes from "QuestTypes" /* 6109 */;
import SessionAdGenerator from "SessionAdGenerator" /* 9738 */;
import QuestDataUtils from "QuestDataUtils" /* 9740 */;
import utils_QuestUtils from "utils/QuestUtils" /* 9741 */;
import QuestTaskUtils from "QuestTaskUtils" /* 9743 */;
import AnalyticsTypes from "AnalyticsTypes" /* 9746 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import DevToolsSettingsStore from "DevToolsSettingsStore" /* 9736 */;
import DeveloperOptionsStore from "DeveloperOptionsStore" /* 1363 */;
import QuestStore from "QuestStore" /* 9696 */;
import size from "module_2" /* 2 */;

let _null, _null2, _null3, clickId, questContentCTA, questContentPosition;

let tmp;
const SessionHeartbeatScheduler = tmp(6072);
function getCommonProperties(adContentId, sourceQuestContent, QUEST, shouldExtendSession) {
  let creative_type;
  obj = SessionAdGenerator;
  let uuid = obj.getOrRefreshAdSession(shouldExtendSession).uuid;
  const obj2 = { client_ad_session_id: uuid, billing_session_id: uuid };
  const obj3 = QuestDataUtils;
  if (!obj3.isBillableQuestContent(sourceQuestContent, QUEST)) {
    const tmpResult = SessionHeartbeatScheduler;
    const activeSessionUnsafe = tmpResult.getActiveSessionUnsafe();
    let uuid1;
    if (activeSessionUnsafe != null) {
      uuid1 = activeSessionUnsafe.uuid;
    }
    if (uuid1 == null) {
      uuid1 = null;
    }
    uuid = uuid1;
  }
  const tmpResult2 = QuestDataUtils;
  const adDecisionData = tmpResult2.getAdDecisionData(adContentId, sourceQuestContent);
  const obj4 = { ad_content_id: adContentId, creative_type };
  const merged = Object.assign(obj2);
  const merged1 = Object.assign(adDecisionData);
  creative_type = adDecisionData.creative_type;
  if (creative_type == null) {
    creative_type = QUEST;
  }
  return obj4;
}
function trackQuestEvent(sourceQuestContent) {
  let allApplicationIds;
  let event;
  let obj7;
  let properties;
  let quest;
  let questId;
  let shouldExtendSession;
  let tmp21Result;
  let trackGuildAndChannelMetadata;
  ({ event, properties, trackGuildAndChannelMetadata, shouldExtendSession } = sourceQuestContent);
  ({ questId, quest } = sourceQuestContent);
  if (shouldExtendSession === undefined) {
    shouldExtendSession = false;
  }
  sourceQuestContent = sourceQuestContent.sourceQuestContent;
  const quests = QuestStore.quests;
  let value = quests.get(questId);
  if (value == null) {
    value = quest;
  }
  if (null != value) {
    const obj2 = { quest_id: value.id, quest_type: obj7.getQuestType(value.config), application_ids: allApplicationIds, quest_status: tmp21Result.getQuestStatus(value) };
    obj7 = utils_QuestUtils;
    const obj8 = QuestTaskUtils;
    allApplicationIds = obj8.getAllApplicationIds(value);
    if (allApplicationIds == null) {
      allApplicationIds = [];
    }
    obj = {};
    const id = value.id;
    tmp21Result = AnalyticsTypes;
    const merged = Object.assign(getCommonProperties(id, sourceQuestContent, tmp21(6113).AdCreativeType.QUEST, shouldExtendSession));
    const merged1 = Object.assign(obj2);
    const merged2 = Object.assign(properties);
    const preview = value.preview;
    if (trackGuildAndChannelMetadata === undefined) {
      trackGuildAndChannelMetadata = false;
    }
    if (!DevToolsSettingsStore.displayTools) {
      const isLoggingAnalyticsEvents = DeveloperOptionsStore.isLoggingAnalyticsEvents;
      if (!preview) {
        const hasItem = set.has(event);
        if (trackGuildAndChannelMetadata) {
          const tmp18Result = AppAnalyticsUtilsDefault;
          tmp18Result.trackWithMetadata(event, obj, hasItem);
        } else {
          const obj3 = { flush: hasItem };
          const tmp18Result2 = AnalyticsUtilsDefault;
          tmp18Result2.track(event, obj, obj3);
        }
      }
    }
  }
}
function trackAdContentEvent(sourceQuestContent) {
  let adContentId;
  let adCreativeType;
  let adMetadataSealed;
  let adTrafficMetadataSealed;
  let event;
  let metadataSealed;
  let noFillDecision;
  let obj4;
  let obj7;
  let prop;
  let properties;
  let questStatus;
  let relatedQuestId;
  let shouldExtendSession;
  let trackGuildAndChannelMetadata;
  ({ adContentId, relatedQuestId, noFillDecision, adCreativeType, event, properties, trackGuildAndChannelMetadata, shouldExtendSession } = sourceQuestContent);
  if (shouldExtendSession === undefined) {
    shouldExtendSession = false;
  }
  sourceQuestContent = sourceQuestContent.sourceQuestContent;
  let quest = null;
  if (null != relatedQuestId) {
    quest = QuestStore.getQuest(relatedQuestId);
  }
  obj = { metadata_sealed: adMetadataSealed, traffic_metadata_sealed: adTrafficMetadataSealed };
  const merged = Object.assign(getCommonProperties(adContentId, sourceQuestContent, adCreativeType, shouldExtendSession));
  const obj2 = QuestDataUtils;
  adMetadataSealed = obj2.getAdMetadataSealed(sourceQuestContent, adContentId);
  if (adMetadataSealed == null) {
    adMetadataSealed = null;
  }
  const tmp4Result = QuestDataUtils;
  adTrafficMetadataSealed = tmp4Result.getAdTrafficMetadataSealed(sourceQuestContent, undefined, adContentId);
  if (adTrafficMetadataSealed == null) {
    adTrafficMetadataSealed = null;
  }
  if (null != noFillDecision) {
    const obj3 = { decision_id: null, is_targeted: false, metadata_sealed: metadataSealed, traffic_metadata_sealed: prop };
    ({ decisionId: obj5.decision_id, metadataSealed } = noFillDecision);
    if (metadataSealed == null) {
      metadataSealed = null;
    }
    prop = noFillDecision.trafficMetadataSealed;
    if (prop == null) {
      prop = null;
    }
    obj4 = obj3;
  } else {
    obj4 = {};
  }
  const merged1 = Object.assign(obj4);
  if (null != relatedQuestId) {
    const obj6 = { quest_id: relatedQuestId, quest_status: questStatus };
    questStatus = null;
    if (null != quest) {
      const tmp4Result2 = AnalyticsTypes;
      questStatus = tmp4Result2.getQuestStatus(quest);
    }
    obj7 = obj6;
  } else {
    obj7 = {};
  }
  const obj8 = {};
  const merged2 = Object.assign(obj7);
  const merged3 = Object.assign(obj);
  const merged4 = Object.assign(properties);
  if (trackGuildAndChannelMetadata === undefined) {
    trackGuildAndChannelMetadata = false;
  }
  if (!DevToolsSettingsStore.displayTools) {
    const isLoggingAnalyticsEvents = DeveloperOptionsStore.isLoggingAnalyticsEvents;
    const hasItem = set.has(event);
    if (trackGuildAndChannelMetadata) {
      const tmp18Result = AppAnalyticsUtilsDefault;
      tmp18Result.trackWithMetadata(event, obj8, hasItem);
    } else {
      const obj9 = { flush: hasItem };
      const tmp18Result2 = AnalyticsUtilsDefault;
      tmp18Result2.track(event, obj8, obj9);
    }
  }
}
function getCommonClickEventProperties() {
  return obj(...arguments);
}
let obj = function _getCommonClickEventProperties() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let advertisingId;
    let advertisingId1;
    let c0;
    let c1;
    let c2;
    let c3;
    let c4;
    let c5;
    let click_id;
    let impression_id;
    let obj6;
    let closure_0 = arg0;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj4 = { value, done: true };
        return obj4;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        let cta_name;
        let client_track_timestamp;
        let closure_7;
        c5 = 2;
        if (0 === impression_id) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            let closure_3 = tmp4;
            let closure_2 = tmp;
            c0 = undefined;
            c1 = undefined;
            c2 = undefined;
            cta_name = undefined;
            ({ questContent: c0, questContentPosition: c1, questContentRowIndex: c2, questContentCTA: c3, impressionId: c4, clickId: c5 } = closure_0);
            client_track_timestamp = undefined;
            closure_7 = undefined;
            impression_id = 1;
            c5 = 1;
            return { value: "format", done: null };
          }
        } else if (1 === impression_id) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            const _Date = Date;
            client_track_timestamp = Date.now();
            const getAdUser = closure_131_0(closure_131_2[14]).getAdUser;
            const tmp30 = closure_131_0(closure_131_2[14]);
            impression_id = 2;
            c5 = 1;
            const obj8 = { value: getAdUser(obj6.getQuestContentName(c0)), done: false };
            obj6 = closure_131_0(closure_131_2[10]);
            return obj8;
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj9 = { value, done: true };
          return obj9;
        } else {
          closure_7 = value;
          const obj10 = { client_track_timestamp, cta_name, impression_id, apple_advertising_id: advertisingId, android_advertising_id: advertisingId1, click_id };
          const obj12 = closure_131_0(closure_131_2[10]);
          const merged = Object.assign(obj12.getContentProperties(c0, c1, c2));
          const merged1 = Object.assign(closure_131_1(closure_131_2[15])());
          advertisingId = null;
          if (null != closure_7) {
            advertisingId = null;
            obj = closure_131_0(closure_131_2[16]);
            if (obj.isIOS()) {
              advertisingId = closure_7.advertisingId;
            }
          }
          advertisingId1 = null;
          if (null != closure_7) {
            advertisingId1 = null;
            const obj2 = closure_131_0(closure_131_2[16]);
            if (obj2.isAndroid()) {
              advertisingId1 = closure_7.advertisingId;
            }
          }
          click_id = c5;
          if (c5 == null) {
            const obj3 = closure_131_0(closure_131_2[17]);
            click_id = obj3.v4();
          }
          c5 = 3;
          const obj11 = { value: obj10, done: true };
          return obj11;
        }
      } catch (tmp34) {
        c5 = 3;
        throw tmp34;
      }
    }
  });
  return obj(...arguments);
};
obj = function _trackQuestContentClicked() {
  obj = _asyncToGenerator(async (questId) => {
    let closure_4;
    let c9 = 0;
    let c10 = 0;
    const iter = (async (arg0, value) => {
      let c0;
      let c1;
      let c2;
      let c3;
      let c4;
      let c5;
      let c6;
      let c7;
      let c8;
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
        try {
          let questContentRowIndex;
          let adTrafficMetadataSealed;
          c10 = 2;
          if (0 === c9) {
            if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 === 2) {
              c10 = 3;
              return { value, done: true };
            } else {
              let closure_6 = tmp4;
              let closure_7 = tmp;
              questId = undefined;
              _null = undefined;
              _null2 = undefined;
              _null3 = undefined;
              questContentRowIndex = undefined;
              impressionId = undefined;
              clickId = undefined;
              trackGuildAndChannelMetadata = undefined;
              sourceQuestContent = undefined;
              ({ questId: c0, questContent: c1, questContentCTA: c2, questContentPosition: c3, questContentRowIndex: c4, impressionId: c5, clickId: c6, trackGuildAndChannelMetadata: c7, sourceQuestContent: c8 } = closure_0);
              adTrafficMetadataSealed = undefined;
              c9 = 1;
              c10 = 1;
              return { value: "format", done: null };
            }
          } else {
            let obj6;
            let properties;
            if (1 === c9) {
              if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else if (arg0 === 2) {
                c10 = 3;
                return { value, done: true };
              } else {
                const obj9 = closure_134_0(closure_134_2[7]);
                adTrafficMetadataSealed = obj9.getAdTrafficMetadataSealed(sourceQuestContent, questId);
                sourceQuestContent = closure_134_10;
                obj6 = { questId, event: closure_134_7.QUEST_CONTENT_CLICKED };
                properties = {};
                c9 = 2;
                c10 = 1;
                const obj7 = { questContent: _null, questContentPosition: _null3, questContentRowIndex, questContentCTA: _null2, impressionId, clickId };
                const obj10 = { value: closure_134_12(obj7), done: false };
                return obj10;
              }
            } else if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 === 2) {
              c10 = 3;
              return { value, done: true };
            } else {
              const merged = Object.assign(value);
              const obj8 = closure_134_0(closure_134_2[7]);
              const adMetadataSealed = obj8.getAdMetadataSealed(sourceQuestContent);
              _null = adMetadataSealed;
              if (adMetadataSealed == null) {
                _null = null;
              }
              properties.metadata_sealed = _null;
              _null2 = adTrafficMetadataSealed;
              if (adTrafficMetadataSealed == null) {
                _null2 = null;
              }
              properties.traffic_metadata_sealed = _null2;
              obj = closure_134_0(closure_134_2[18]);
              const currentQuestHomeSearchSession = obj.getCurrentQuestHomeSearchSession();
              let uuid;
              if (currentQuestHomeSearchSession != null) {
                uuid = currentQuestHomeSearchSession.uuid;
              }
              _null3 = uuid;
              if (uuid == null) {
                _null3 = null;
              }
              properties.search_session_id = _null3;
              obj6.properties = properties;
              obj6.trackGuildAndChannelMetadata = trackGuildAndChannelMetadata;
              const obj2 = closure_134_0(closure_134_2[7]);
              obj6.shouldExtendSession = obj2.isBillableQuestContent(_null);
              obj6.sourceQuestContent = sourceQuestContent;
              sourceQuestContent(obj6);
              c10 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          }
        } catch (tmp28) {
          c10 = 3;
          throw tmp28;
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _trackAdContentClicked() {
  obj = _asyncToGenerator(async (adContentId) => {
    let c5 = 0;
    let c6 = 0;
    const iter = (async (arg0, value) => {
      let c0;
      let c1;
      let c2;
      let c3;
      let c4;
      let c5;
      let c6;
      let c7;
      let c8;
      let c9;
      if (questContentRowIndex === 2) {
        questContentRowIndex = 3;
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
          questContentRowIndex = 2;
          if (0 === questContentPosition) {
            if (arg0 === 1) {
              questContentRowIndex = 3;
              throw value;
            } else if (arg0 === 2) {
              questContentRowIndex = 3;
              return { value, done: true };
            } else {
              let closure_3 = tmp4;
              let closure_4 = tmp;
              adContentId = undefined;
              relatedQuestId = undefined;
              adCreativeType = undefined;
              questContent = undefined;
              questContentCTA = undefined;
              impressionId = undefined;
              trackGuildAndChannelMetadata = undefined;
              sourceQuestContent = undefined;
              ({ adContentId: c0, relatedQuestId: c1, adCreativeType: c2, questContent: c3, questContentCTA: c4, questContentPosition: c5, questContentRowIndex: c6, impressionId: c7, trackGuildAndChannelMetadata: c8, sourceQuestContent: c9 } = closure_0);
              questContentPosition = 1;
              questContentRowIndex = 1;
              return { value: "format", done: null };
            }
          } else {
            let obj5;
            if (1 === questContentPosition) {
              if (arg0 === 1) {
                questContentRowIndex = 3;
                throw value;
              } else if (arg0 === 2) {
                questContentRowIndex = 3;
                return { value, done: true };
              } else {
                adCreativeType = closure_131_11;
                obj5 = { adContentId, relatedQuestId, adCreativeType, event: closure_131_7.QUEST_CONTENT_CLICKED };
                const obj6 = { questContent, questContentPosition, questContentRowIndex, questContentCTA, impressionId };
                questContentPosition = 2;
                questContentRowIndex = 1;
                const obj7 = { value: closure_131_12(obj6), done: false };
                return obj7;
              }
            } else if (arg0 === 1) {
              questContentRowIndex = 3;
              throw value;
            } else if (arg0 === 2) {
              questContentRowIndex = 3;
              return { value, done: true };
            } else {
              obj5.properties = value;
              obj5.trackGuildAndChannelMetadata = trackGuildAndChannelMetadata;
              obj = closure_131_0(closure_131_2[7]);
              obj5.shouldExtendSession = obj.isBillableQuestContent(questContent);
              obj5.sourceQuestContent = sourceQuestContent;
              adCreativeType(obj5);
              questContentRowIndex = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          }
        } catch (tmp15) {
          questContentRowIndex = 3;
          throw tmp15;
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
const AnalyticEvents = Constants.AnalyticEvents;
const items = [, , ];
({ QUEST_CONTENT_VIEWED: arr[0], QUEST_CONTENT_ENGAGED_VIEWED: arr[1], QUEST_CONTENT_CLICKED: arr[2] } = AnalyticEvents);
const set = new Set(items);
const result = size.fileFinishedImporting("modules/quests/lib/analytics/AnalyticsActions.tsx");

export function getAdSessionProperties(sourceQuestContent, QUEST_HOME_HERO, shouldExtendSession) {
  obj = SessionAdGenerator;
  let uuid = obj.getOrRefreshAdSession(shouldExtendSession).uuid;
  const obj2 = { client_ad_session_id: uuid, billing_session_id: uuid };
  const obj3 = QuestDataUtils;
  if (!obj3.isBillableQuestContent(sourceQuestContent, QUEST_HOME_HERO)) {
    const tmpResult = SessionHeartbeatScheduler;
    const activeSessionUnsafe = tmpResult.getActiveSessionUnsafe();
    let uuid1;
    if (activeSessionUnsafe != null) {
      uuid1 = activeSessionUnsafe.uuid;
    }
    if (uuid1 == null) {
      uuid1 = null;
    }
    uuid = uuid1;
  }
  return obj2;
}
export { trackQuestEvent };
export const AppStoreOverlayVariant = { NATIVE: "native", CUSTOM: "custom" };
export const AppStoreOverlaySurfaces = { MAIN_CTA: "main_cta", RATING_STAT: "rating_stat", SEE_MORE: "see_more" };
export function trackAppStoreOverlayEvent(arg0) {
  let event;
  let inlineStoreAppId;
  let obj2;
  let obj3;
  let obj5;
  let obj7;
  let obj9;
  let overlaySurface;
  let overlayVariant;
  let quest;
  let timeSpentMs;
  let tmp16;
  let tmp9;
  let trackingCtx;
  ({ quest, trackingCtx, event, timeSpentMs, overlaySurface } = arg0);
  obj = { content_name: obj2.getQuestContentName(trackingCtx.content), cta_name: null, impression_id: null, source_content_name: obj3.getQuestContentName(trackingCtx.sourceQuestContent), app_id: inlineStoreAppId, content_position: trackingCtx.position, overlay_variant: overlayVariant };
  ({ inlineStoreAppId, overlayVariant } = arg0);
  ({ ctaContent: obj.cta_name, impressionId: obj.impression_id } = trackingCtx);
  obj2 = AnalyticsTypes;
  obj3 = AnalyticsTypes;
  if (AnalyticEvents.QUEST_APP_STORE_OVERLAY_CLOSED === event) {
    const obj4 = { questId: quest.id, event, properties: obj5, sourceQuestContent: trackingCtx.sourceQuestContent };
    obj5 = { time_spent_ms: timeSpentMs };
    const merged = Object.assign(obj);
    const tmp18 = trackQuestEvent;
    if (timeSpentMs == null) {
      timeSpentMs = null;
    }
    tmp18(obj4);
  } else if (AnalyticEvents.QUEST_APP_STORE_OVERLAY_RETURNED === event) {
    const obj6 = { questId: quest.id, event, properties: obj7, sourceQuestContent: trackingCtx.sourceQuestContent };
    obj7 = { time_spent_ms: tmp16, overlay_surface: overlaySurface };
    const merged1 = Object.assign(obj);
    tmp16 = timeSpentMs;
    const tmp11 = trackQuestEvent;
    if (timeSpentMs == null) {
      tmp16 = null;
    }
    if (overlaySurface == null) {
      overlaySurface = null;
    }
    tmp11(obj6);
  } else if (AnalyticEvents.QUEST_APP_STORE_OVERLAY_BACKGROUNDED === event) {
    const obj8 = { questId: quest.id, event, properties: obj9, sourceQuestContent: trackingCtx.sourceQuestContent };
    obj9 = { overlay_surface: tmp9 };
    const merged2 = Object.assign(obj);
    tmp9 = overlaySurface;
    const tmp4 = trackQuestEvent;
    if (overlaySurface == null) {
      tmp9 = null;
    }
    tmp4(obj8);
  } else if (AnalyticEvents.QUEST_APP_STORE_OVERLAY_OPEN_SUCCEEDED === event) {
    const obj10 = { questId: quest.id, event, properties: obj, sourceQuestContent: trackingCtx.sourceQuestContent };
    trackQuestEvent(obj10);
  }
}
export const AppStoreOverlayCarouselTypes = { MEDIA: "media", STATS: "stats" };
export function getAppStoreOverlayStoreAppIds(appId) {
  let tmp2;
  appId = appId.appId;
  let tmp;
  if ("ios" === appId.platform) {
    tmp = appId;
  }
  obj = { iosAppId: tmp, androidAppId: tmp2 };
  tmp2 = undefined;
  if ("android" === appId.platform) {
    tmp2 = appId;
  }
  return obj;
}
export function trackAppStoreOverlayCarouselScroll(arg0) {
  let adContentId;
  let androidAppId;
  let carouselPosition;
  let carouselSize;
  let carouselType;
  let iosAppId;
  let questId;
  let scrollingDirection;
  ({ questId, adContentId, iosAppId, androidAppId } = arg0);
  ({ carouselType, scrollingDirection, carouselPosition, carouselSize } = arg0);
  const track = AnalyticsUtilsDefault.track;
  const QUEST_APP_STORE_OVERLAY_CAROUSEL_SCROLL = AnalyticEvents.QUEST_APP_STORE_OVERLAY_CAROUSEL_SCROLL;
  AnalyticsUtilsDefault;
  if (questId == null) {
    questId = null;
  }
  obj = { quest_id: questId, ad_content_id: adContentId, ios_app_id: iosAppId, android_app_id: androidAppId, carousel_type: carouselType, scrolling_direction: scrollingDirection, carousel_position: carouselPosition, carousel_size: carouselSize };
  if (adContentId == null) {
    adContentId = null;
  }
  if (iosAppId == null) {
    iosAppId = null;
  }
  if (androidAppId == null) {
    androidAppId = null;
  }
  track(QUEST_APP_STORE_OVERLAY_CAROUSEL_SCROLL, obj);
}
export function createAppStoreOverlayCarouselScrollTracker(arg0, appId) {
  let closure_0 = arg0;
  return (arg0) => {
    let adContentId;
    let androidAppId;
    let carouselPosition;
    let carouselSize;
    let carouselType;
    let iosAppId;
    let questId;
    let scrollingDirection;
    let tmp4;
    obj = {};
    const merged = Object.assign(closure_0);
    appId = appId.appId;
    let tmp3;
    if ("ios" === appId.platform) {
      tmp3 = appId;
    }
    const obj2 = { iosAppId: tmp3, androidAppId: tmp4 };
    tmp4 = undefined;
    if ("android" === appId.platform) {
      tmp4 = appId;
    }
    const merged1 = Object.assign(obj2);
    const merged2 = Object.assign(arg0);
    ({ questId, adContentId, iosAppId, androidAppId } = obj);
    ({ carouselType, scrollingDirection, carouselPosition, carouselSize } = obj);
    const track = AnalyticsUtilsDefault.track;
    const QUEST_APP_STORE_OVERLAY_CAROUSEL_SCROLL = AnalyticEvents.QUEST_APP_STORE_OVERLAY_CAROUSEL_SCROLL;
    AnalyticsUtilsDefault;
    if (questId == null) {
      questId = null;
    }
    const obj3 = { quest_id: questId, ad_content_id: adContentId, ios_app_id: iosAppId, android_app_id: androidAppId, carousel_type: carouselType, scrolling_direction: scrollingDirection, carousel_position: carouselPosition, carousel_size: carouselSize };
    if (adContentId == null) {
      adContentId = null;
    }
    if (iosAppId == null) {
      iosAppId = null;
    }
    if (androidAppId == null) {
      androidAppId = null;
    }
    track(QUEST_APP_STORE_OVERLAY_CAROUSEL_SCROLL, obj3);
  };
}
export function trackAdContentAppStoreOverlayEvent(arg0) {
  let adContentId;
  let adCreativeType;
  let event;
  let inlineStoreAppId;
  let obj2;
  let obj3;
  let obj5;
  let obj7;
  let obj9;
  let overlaySurface;
  let overlayVariant;
  let timeSpentMs;
  let tmp16;
  let tmp9;
  let trackingCtx;
  ({ adContentId, adCreativeType, trackingCtx, event, timeSpentMs, overlaySurface } = arg0);
  obj = { content_name: obj2.getQuestContentName(trackingCtx.content), cta_name: null, impression_id: null, source_content_name: obj3.getQuestContentName(trackingCtx.sourceQuestContent), app_id: inlineStoreAppId, content_position: trackingCtx.position, overlay_variant: overlayVariant };
  ({ inlineStoreAppId, overlayVariant } = arg0);
  ({ ctaContent: obj.cta_name, impressionId: obj.impression_id } = trackingCtx);
  obj2 = AnalyticsTypes;
  obj3 = AnalyticsTypes;
  if (AnalyticEvents.QUEST_APP_STORE_OVERLAY_CLOSED === event) {
    const obj4 = { adContentId, adCreativeType, event, properties: obj5, sourceQuestContent: trackingCtx.sourceQuestContent };
    obj5 = { time_spent_ms: timeSpentMs };
    const merged = Object.assign(obj);
    const tmp18 = trackAdContentEvent;
    if (timeSpentMs == null) {
      timeSpentMs = null;
    }
    tmp18(obj4);
  } else if (AnalyticEvents.QUEST_APP_STORE_OVERLAY_RETURNED === event) {
    const obj6 = { adContentId, adCreativeType, event, properties: obj7, sourceQuestContent: trackingCtx.sourceQuestContent };
    obj7 = { time_spent_ms: tmp16, overlay_surface: overlaySurface };
    const merged1 = Object.assign(obj);
    tmp16 = timeSpentMs;
    const tmp11 = trackAdContentEvent;
    if (timeSpentMs == null) {
      tmp16 = null;
    }
    if (overlaySurface == null) {
      overlaySurface = null;
    }
    tmp11(obj6);
  } else if (AnalyticEvents.QUEST_APP_STORE_OVERLAY_BACKGROUNDED === event) {
    const obj8 = { adContentId, adCreativeType, event, properties: obj9, sourceQuestContent: trackingCtx.sourceQuestContent };
    obj9 = { overlay_surface: tmp9 };
    const merged2 = Object.assign(obj);
    tmp9 = overlaySurface;
    const tmp4 = trackAdContentEvent;
    if (overlaySurface == null) {
      tmp9 = null;
    }
    tmp4(obj8);
  } else if (AnalyticEvents.QUEST_APP_STORE_OVERLAY_OPEN_SUCCEEDED === event) {
    const obj10 = { adContentId, adCreativeType, event, properties: obj, sourceQuestContent: trackingCtx.sourceQuestContent };
    trackAdContentEvent(obj10);
  }
}
export { trackAdContentEvent };
export { getCommonClickEventProperties };
export function trackQuestContentClicked() {
  return obj(...arguments);
}
export function trackAdContentClicked() {
  return obj(...arguments);
}
export function trackQuestHomeOrbShopCarouselViewed(arg0) {
  let carouselSize;
  let isPlaceholderCarousel;
  let obtainableOrbRewards;
  ({ obtainableOrbRewards, carouselSize, isPlaceholderCarousel } = arg0);
  obj = AnalyticsUtilsDefault;
  obj.track(AnalyticEvents.QUEST_HOME_ORB_SHOP_CAROUSEL_VIEWED, { obtainable_orb_rewards: obtainableOrbRewards, carousel_size: carouselSize, is_placeholder_carousel: isPlaceholderCarousel });
}
export function trackQuestHomeOrbShopCarouselScroll(arg0) {
  let carouselPosition;
  let carouselSize;
  let scrollingDirection;
  ({ scrollingDirection, carouselPosition, carouselSize } = arg0);
  obj = AnalyticsUtilsDefault;
  obj.track(AnalyticEvents.QUEST_HOME_ORB_SHOP_CAROUSEL_SCROLL, { scrolling_direction: scrollingDirection, carousel_position: carouselPosition, carousel_size: carouselSize });
}
export function trackBountyCarouselEmptyStateViewed(reason) {
  obj = SessionAdGenerator;
  let uuid = obj.getOrRefreshAdSession().uuid;
  const obj2 = { client_ad_session_id: uuid, billing_session_id: uuid, reason };
  const track = AnalyticsUtilsDefault.track;
  const BOUNTY_CAROUSEL_EMPTY_STATE_VIEWED = AnalyticEvents.BOUNTY_CAROUSEL_EMPTY_STATE_VIEWED;
  AnalyticsUtilsDefault;
  const obj3 = QuestDataUtils;
  if (!obj3.isBillableQuestContent(QuestTypes.QuestContent.QUEST_HOME_ENTRYPOINT_MOBILE)) {
    const tmpResult = SessionHeartbeatScheduler;
    const activeSessionUnsafe = tmpResult.getActiveSessionUnsafe();
    let uuid1;
    if (activeSessionUnsafe != null) {
      uuid1 = activeSessionUnsafe.uuid;
    }
    if (uuid1 == null) {
      uuid1 = null;
    }
    uuid = uuid1;
  }
  track(BOUNTY_CAROUSEL_EMPTY_STATE_VIEWED, obj2);
}
export function trackBountyVerticalScroll(arg0) {
  let scrollSessionId;
  let scrollingDirection;
  let scrollingType;
  let timeWatchedPreScrollMs;
  let uuid1;
  let verticalScrollingPosition;
  ({ scrollingType, scrollingDirection, verticalScrollingPosition, scrollSessionId, timeWatchedPreScrollMs } = arg0);
  obj = SessionAdGenerator;
  const uuid = obj.getOrRefreshAdSession().uuid;
  const obj2 = { client_ad_session_id: uuid, billing_session_id: uuid1, scrolling_type: scrollingType, scrolling_direction: scrollingDirection, vertical_scrolling_position: verticalScrollingPosition, scroll_session_id: scrollSessionId, time_watched_pre_scroll_ms: timeWatchedPreScrollMs };
  const track = AnalyticsUtilsDefault.track;
  const BOUNTY_VERTICAL_SCROLL = AnalyticEvents.BOUNTY_VERTICAL_SCROLL;
  AnalyticsUtilsDefault;
  const obj3 = SessionHeartbeatScheduler;
  const activeSessionUnsafe = obj3.getActiveSessionUnsafe();
  uuid1 = undefined;
  if (activeSessionUnsafe != null) {
    uuid1 = activeSessionUnsafe.uuid;
  }
  if (uuid1 == null) {
    uuid1 = null;
  }
  track(BOUNTY_VERTICAL_SCROLL, obj2);
}
export function trackQuestHomeCarouselScroll(questContent) {
  let carouselSize;
  let scrollWindowEndIndex;
  let scrollWindowSize;
  let scrollWindowStartIndex;
  let scrollingDirection;
  let scrollingType;
  let tmpResult2;
  questContent = questContent.questContent;
  ({ scrollingType, scrollingDirection, scrollWindowStartIndex, scrollWindowEndIndex, scrollWindowSize, carouselSize } = questContent);
  obj = SessionAdGenerator;
  let uuid = obj.getOrRefreshAdSession().uuid;
  const obj2 = { scrolling_type: scrollingType, client_ad_session_id: uuid, billing_session_id: uuid, scrolling_direction: scrollingDirection, scroll_window_start_index: scrollWindowStartIndex, scroll_window_end_index: scrollWindowEndIndex, scroll_window_size: scrollWindowSize, content_name: tmpResult2.getQuestContentName(questContent), content_id: questContent, carousel_size: carouselSize };
  const track = AnalyticsUtilsDefault.track;
  const QUEST_HOME_CAROUSEL_SCROLL = AnalyticEvents.QUEST_HOME_CAROUSEL_SCROLL;
  AnalyticsUtilsDefault;
  const obj3 = QuestDataUtils;
  if (!obj3.isBillableQuestContent(questContent)) {
    const tmpResult = SessionHeartbeatScheduler;
    const activeSessionUnsafe = tmpResult.getActiveSessionUnsafe();
    let uuid1;
    if (activeSessionUnsafe != null) {
      uuid1 = activeSessionUnsafe.uuid;
    }
    if (uuid1 == null) {
      uuid1 = null;
    }
    uuid = uuid1;
  }
  tmpResult2 = AnalyticsTypes;
  track(QUEST_HOME_CAROUSEL_SCROLL, obj2);
}
export function trackQuestHomeSearchEntered(searchSessionId) {
  let uuid1;
  searchSessionId = searchSessionId.searchSessionId;
  obj = SessionAdGenerator;
  const uuid = obj.getOrRefreshAdSession().uuid;
  const obj2 = { client_ad_session_id: uuid, billing_session_id: uuid1, search_session_id: searchSessionId };
  const track = AnalyticsUtilsDefault.track;
  const QUEST_HOME_SEARCH_ENTERED = AnalyticEvents.QUEST_HOME_SEARCH_ENTERED;
  AnalyticsUtilsDefault;
  const obj3 = SessionHeartbeatScheduler;
  const activeSessionUnsafe = obj3.getActiveSessionUnsafe();
  uuid1 = undefined;
  if (activeSessionUnsafe != null) {
    uuid1 = activeSessionUnsafe.uuid;
  }
  if (uuid1 == null) {
    uuid1 = null;
  }
  track(QUEST_HOME_SEARCH_ENTERED, obj2);
}
export function trackQuestHomeSearchClosed(arg0) {
  let searchSessionDurationMs;
  let searchSessionId;
  let uuid1;
  ({ searchSessionId, searchSessionDurationMs } = arg0);
  obj = SessionAdGenerator;
  const uuid = obj.getOrRefreshAdSession().uuid;
  const obj2 = { client_ad_session_id: uuid, billing_session_id: uuid1, search_session_id: searchSessionId, search_session_duration_ms: searchSessionDurationMs };
  const track = AnalyticsUtilsDefault.track;
  const QUEST_HOME_SEARCH_CLOSED = AnalyticEvents.QUEST_HOME_SEARCH_CLOSED;
  AnalyticsUtilsDefault;
  const obj3 = SessionHeartbeatScheduler;
  const activeSessionUnsafe = obj3.getActiveSessionUnsafe();
  uuid1 = undefined;
  if (activeSessionUnsafe != null) {
    uuid1 = activeSessionUnsafe.uuid;
  }
  if (uuid1 == null) {
    uuid1 = null;
  }
  track(QUEST_HOME_SEARCH_CLOSED, obj2);
}
export function trackQuestHomeSearchQuerySubmitted(arg0) {
  let hasResults;
  let resultsCount;
  let searchQuery;
  let searchQueryLength;
  let searchSessionId;
  let uuid1;
  ({ searchSessionId, searchQuery, searchQueryLength, resultsCount, hasResults } = arg0);
  obj = SessionAdGenerator;
  const uuid = obj.getOrRefreshAdSession().uuid;
  const obj2 = { client_ad_session_id: uuid, billing_session_id: uuid1, search_session_id: searchSessionId, search_query: searchQuery, search_query_length: searchQueryLength, results_count: resultsCount, has_results: hasResults };
  const track = AnalyticsUtilsDefault.track;
  const QUEST_HOME_SEARCH_QUERY_SUBMITTED = AnalyticEvents.QUEST_HOME_SEARCH_QUERY_SUBMITTED;
  AnalyticsUtilsDefault;
  const obj3 = SessionHeartbeatScheduler;
  const activeSessionUnsafe = obj3.getActiveSessionUnsafe();
  uuid1 = undefined;
  if (activeSessionUnsafe != null) {
    uuid1 = activeSessionUnsafe.uuid;
  }
  if (uuid1 == null) {
    uuid1 = null;
  }
  track(QUEST_HOME_SEARCH_QUERY_SUBMITTED, obj2);
}
export function trackQuestContentQuestBarOrDockModeChange(arg0) {
  let adMetadataSealed;
  let adTrafficMetadataSealed;
  let mode;
  let obj3;
  let prevMode;
  let questContent;
  let questId;
  let sourceQuestContent;
  ({ sourceQuestContent, questId } = arg0);
  ({ questContent, mode, prevMode } = arg0);
  obj = AnalyticsTypes;
  const contentProperties = obj.getContentProperties(questContent);
  const obj2 = { questId, event: AnalyticEvents.QUEST_BAR_MODE_CHANGED, properties: obj3, sourceQuestContent };
  obj3 = { content_id: contentProperties.content_id, content_name: contentProperties.content_name, mode, previous_mode: prevMode, metadata_sealed: adMetadataSealed, traffic_metadata_sealed: adTrafficMetadataSealed };
  const obj4 = QuestDataUtils;
  adMetadataSealed = obj4.getAdMetadataSealed(sourceQuestContent, questId);
  const tmp4 = trackQuestEvent;
  if (adMetadataSealed == null) {
    adMetadataSealed = null;
  }
  const tmpResult = QuestDataUtils;
  adTrafficMetadataSealed = tmpResult.getAdTrafficMetadataSealed(sourceQuestContent, questId);
  if (adTrafficMetadataSealed == null) {
    adTrafficMetadataSealed = null;
  }
  tmp4(obj2);
}
export function trackAdContentQuestBarOrDockModeChange(arg0) {
  let adContentId;
  let adCreativeType;
  let mode;
  let prevMode;
  let questContent;
  let sourceQuestContent;
  ({ adContentId, adCreativeType, questContent, sourceQuestContent, mode, prevMode } = arg0);
  obj = AnalyticsTypes;
  const contentProperties = obj.getContentProperties(questContent);
  const obj2 = { adContentId, adCreativeType, event: AnalyticEvents.QUEST_BAR_MODE_CHANGED, properties: { content_id: contentProperties.content_id, content_name: contentProperties.content_name, mode, previous_mode: prevMode }, sourceQuestContent };
  trackAdContentEvent(obj2);
}
export function trackQuestContentRenderingFailure(arg0) {
  let impressionId;
  let questContent;
  let questId;
  let reason;
  let sourceQuestContent;
  ({ questId, questContent, sourceQuestContent, reason, impressionId } = arg0);
  obj = AnalyticsTypes;
  const contentProperties = obj.getContentProperties(questContent);
  const obj2 = { questId, event: AnalyticEvents.QUEST_CONTENT_RENDERING_FAILURE, properties: { content_id: contentProperties.content_id, content_name: contentProperties.content_name, reason, impression_id: impressionId }, sourceQuestContent };
  trackQuestEvent(obj2);
}
export function trackAdContentRenderingFailure(arg0) {
  let adContentId;
  let adCreativeType;
  let impressionId;
  let questContent;
  let reason;
  let sourceQuestContent;
  ({ adContentId, adCreativeType, questContent, sourceQuestContent, reason, impressionId } = arg0);
  obj = AnalyticsTypes;
  const contentProperties = obj.getContentProperties(questContent);
  const obj2 = { adContentId, adCreativeType, event: AnalyticEvents.QUEST_CONTENT_RENDERING_FAILURE, properties: { content_id: contentProperties.content_id, content_name: contentProperties.content_name, reason, impression_id: impressionId }, sourceQuestContent };
  trackAdContentEvent(obj2);
}
export function trackQuestEmbedFallbackViewed(questId, EXCLUDED_QUEST) {
  obj = AppAnalyticsUtilsDefault;
  const obj2 = { quest_id: questId, reason: EXCLUDED_QUEST };
  obj.trackWithMetadata(AnalyticEvents.QUEST_EMBED_FALLBACK_VIEWED, obj2);
}
