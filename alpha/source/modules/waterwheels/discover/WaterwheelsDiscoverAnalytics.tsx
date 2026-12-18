// Module ID: 18861
// Function ID: 18862
// Name: WaterwheelsDiscoverAnalytics
// Dependencies: [1071, 9103, 1259, 2]
// Exports: getDiscoverActionParameters

// Module 18861 (WaterwheelsDiscoverAnalytics)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import WaterwheelsCardTypes from "WaterwheelsCardTypes" /* 9103 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
const gravity = "gravity";
const waterwheels_discover = "waterwheels_discover";
let obj = {
  sessionStarted(arg0) {
    let loadId;
    let previousSessionCount;
    let sessionId;
    let startMs;
    ({ sessionId, loadId, startMs, previousSessionCount } = arg0);
    const obj = AnalyticsUtilsDefault;
    const obj2 = { load_id: loadId, session_start_time_ms: startMs, icymi_session_id: sessionId, previous_icymi_session_count: previousSessionCount, ux_variation: waterwheels_discover };
    return obj.track(AnalyticEvents.FEED_SESSION_STARTED, obj2);
  },
  sessionCompleted(loadId) {
    const obj = AnalyticsUtilsDefault;
    const obj2 = { load_id: loadId.loadId, session_duration_ms: loadId.endMs - loadId.startMs, session_start_time_ms: loadId.startMs, session_end_time_ms: loadId.endMs, impression_count: loadId.impressionCount, unique_impression_count: loadId.uniqueImpressionCount, feed_reload_count: loadId.feedReloadCount, icymi_session_id: loadId.sessionId, feed_visible_items_changed_count: loadId.visibleItemsChangedCount, impression_item_types: loadId.impressionItemTypes, latest_dwell_start_time_ms: loadId.latestDwellStartMs, previous_icymi_session_count: loadId.previousSessionCount, ux_variation: waterwheels_discover, interaction_count: loadId.interactionCount, dwelled_count: loadId.dwellCount };
    return obj.track(AnalyticEvents.FEED_SESSION_COMPLETED, obj2);
  },
  seenBatch(items) {
    items = items.items;
    const first = items[0];
    let loadId;
    const track = AnalyticsUtilsDefault.track;
    const FEED_ITEM_SEEN_BATCH = AnalyticEvents.FEED_ITEM_SEEN_BATCH;
    AnalyticsUtilsDefault;
    if (first != null) {
      loadId = first.loadId;
    }
    if (loadId == null) {
      loadId = null;
    }
    const obj = { load_id: loadId, home_session_id: gravity, feed_item_ids: items.map((itemId) => itemId.itemId), feed_item_types: items.map((cardType) => cardType.cardType), feed_item_indices: items.map((brokerPosition) => brokerPosition.brokerPosition), num_items: items.length, version: 3 };
    return track(FEED_ITEM_SEEN_BATCH, obj);
  },
  dwell1s(load_id) {
    const obj = AnalyticsUtilsDefault;
    const obj2 = { load_id: load_id.item.loadId, impression_id: load_id.impressionId, item_id: load_id.item.itemId, item_type: load_id.item.cardType, dwell_start_time_ms: load_id.startMs, icymi_session_id: load_id.sessionId, trigger_type: load_id.triggerType, item_feed_index: load_id.item.brokerPosition, is_initially_visible: load_id.isInitiallyVisible, item_score: load_id.item.score, item_channel_type: null, item_card_height: null, is_dwelling: load_id.isDwelling, interaction_action_types: load_id.interactionActionTypes, interaction_count: load_id.interactionCount, ux_variation: waterwheels_discover, session_impression_index: load_id.sessionImpressionIndex };
    return obj.track(AnalyticEvents.FEED_ITEM_1S_DWELLED, obj2);
  },
  dwelled(load_id) {
    const obj = AnalyticsUtilsDefault;
    const obj2 = { load_id: load_id.item.loadId, impression_id: load_id.impressionId, dwell_time_ms: load_id.endMs - load_id.startMs, item_id: load_id.item.itemId, item_type: load_id.item.cardType, dwell_start_time_ms: load_id.startMs, dwell_end_time_ms: load_id.endMs, icymi_session_id: load_id.sessionId, trigger_type: load_id.triggerType, item_feed_index: load_id.item.brokerPosition, is_initially_visible: load_id.isInitiallyVisible, item_score: load_id.item.score, item_channel_type: null, item_card_height: null, ux_variation: waterwheels_discover, interaction_action_types: load_id.interactionActionTypes, interaction_count: load_id.interactionCount, session_impression_index: load_id.sessionImpressionIndex };
    return obj.track(AnalyticEvents.FEED_ITEM_DWELLED, obj2);
  },
  interacted(arg0) {
    let impressionId;
    let item;
    let obj3;
    let parameters;
    let sessionId;
    let sessionInteractionIndex;
    ({ item, parameters } = arg0);
    ({ sessionId, impressionId, sessionInteractionIndex } = arg0);
    const obj = { load_id: item.loadId, feed_item_type: item.cardType, feed_item_id: item.itemId, home_session_id: gravity, action_type: parameters.actionType, feed_item_index: item.brokerPosition, icymi_session_id: sessionId, impression_id: impressionId, ux_variation: waterwheels_discover, session_interaction_index: sessionInteractionIndex, guild_id: parameters.guildId };
    const track = AnalyticsUtilsDefault.track;
    const FEED_ITEM_INTERACTED = AnalyticEvents.FEED_ITEM_INTERACTED;
    AnalyticsUtilsDefault;
    if (null != item.messageId) {
      obj3 = { message_id: item.messageId };
      const obj2 = { message_id: item.messageId };
    } else {
      obj3 = {};
    }
    const merged = Object.assign(obj3);
    ({ gameId: obj.game_id, connectionProvider: obj.connection_provider } = parameters);
    return track(FEED_ITEM_INTERACTED, obj);
  },
  actioned(arg0) {
    let impressionId;
    let item;
    let outcome;
    let parameters;
    let reason;
    let sessionActionIndex;
    let sessionId;
    let tmp2;
    ({ item, parameters, outcome } = arg0);
    ({ sessionId, impressionId, sessionActionIndex } = arg0);
    const obj = { load_id: item.loadId, icymi_session_id: sessionId, ux_variation: waterwheels_discover, session_action_index: sessionActionIndex, item_id: item.itemId, item_type: item.cardType, impression_id: impressionId, action_gesture_type: parameters.gestureType, action_target_element: parameters.targetElement, action_intent_type: parameters.intentType, action_destination_type: parameters.destinationType, guild_id: parameters.guildId, item_feed_index: item.brokerPosition, item_card_type: item.cardType, action_outcome: tmp2, action_failure_reason: reason };
    tmp2 = undefined;
    const track = AnalyticsUtilsDefault.track;
    const FEED_ITEM_ACTIONED = AnalyticEvents.FEED_ITEM_ACTIONED;
    AnalyticsUtilsDefault;
    if (outcome != null) {
      tmp2 = outcome.outcome;
    }
    let tmp3;
    if (outcome != null) {
      tmp3 = outcome.outcome;
    }
    reason = undefined;
    if ("failed" === tmp3) {
      reason = outcome.reason;
    }
    return track(FEED_ITEM_ACTIONED, obj);
  }
};
const result = size.fileFinishedImporting("modules/waterwheels/discover/WaterwheelsDiscoverAnalytics.tsx");

export const DISCOVER_HOME_SESSION_ID = "gravity";
export const DISCOVER_UX_VARIATION = "waterwheels_discover";
export function getDiscoverActionParameters(type, arg1) {
  let game_id;
  let provider;
  let str = "item_body";
  if ("identity" === arg1) {
    str = "item_header";
  }
  type = type.type;
  if ("expand_announcement" === type) {
    return { actionType: "expand_announcement", gestureType: "press", targetElement: str, intentType: "open", destinationType: "none", guildId: type.guildId };
  } else if ("add_game" === type) {
    return { actionType: "add_game", gestureType: "press", targetElement: str, intentType: "configure", destinationType: "none", guildId: null, gameId: type.gameId };
  } else if ("guild_profile" === type) {
    return { actionType: "press_guild_profile", gestureType: "press", targetElement: str, intentType: "navigate", destinationType: "guild_profile", guildId: type.guildId };
  } else if ("connection_settings" === type) {
    return { actionType: "press_connect_account", gestureType: "press", targetElement: str, intentType: "navigate", destinationType: "unknown", guildId: null, connectionProvider: type.provider };
  } else if (WaterwheelsCardTypes.WaterwheelsActionType.JOIN_GUILD === type) {
    return { actionType: "press_join_guild", gestureType: "press", targetElement: str, intentType: "join", destinationType: "guild", guildId: type.value.guild_id };
  } else if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GUILD === type) {
    let str3 = "press";
    if ("identity" === arg1) {
      str3 = "press_header";
    }
    return { actionType: str3, gestureType: "press", targetElement: str, intentType: "navigate", destinationType: "guild", guildId: type.value.guild_id };
  } else if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_NUDGE === type) {
    return { actionType: "press", gestureType: "press", targetElement: str, intentType: "configure", destinationType: "none", guildId: null };
  } else {
    let str2 = "press";
    if (type.type === WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GAME) {
      str2 = "press_game_profile";
    }
    const obj = { actionType: str2, gestureType: "press", targetElement: str, intentType: "open", destinationType: "unknown", guildId: null, gameId: game_id, connectionProvider: provider };
    game_id = undefined;
    if (type.type === WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GAME) {
      game_id = type.value.game_id;
    }
    provider = undefined;
    if (type.type === WaterwheelsCardTypes.WaterwheelsActionType.OPEN_CONNECTION) {
      provider = type.value.provider;
    }
    return obj;
  }
}
export const discoverAnalyticsTracker = obj;
