// Module ID: 16980
// Function ID: 16981
// Name: PlayableAnalytics
// Dependencies: [9693, 6085, 6083, 2]
// Exports: trackPlayableEvent

// Module 16980 (PlayableAnalytics)
import QuestContent from "QuestContent" /* 6083 */;
import AdCreativeType from "AdCreativeType" /* 6085 */;
import AnalyticsActions from "AnalyticsActions" /* 9693 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/PlayableAnalytics.tsx");

export function trackPlayableEvent(id, impressionId, arg2) {
  let event;
  let obj2;
  let properties;
  ({ event, properties } = arg2);
  const tmp = AnalyticsActions;
  const trackAdContentEvent = tmp.trackAdContentEvent;
  const obj = { adContentId: id, adCreativeType: AdCreativeType.AdCreativeType.PLAYABLE, sourceQuestContent: QuestContent.QuestContent.QUEST_BAR_MOBILE, event, properties: obj2 };
  obj2 = { impression_id: impressionId };
  const merged = Object.assign(properties);
  trackAdContentEvent(obj);
}
