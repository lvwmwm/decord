// Module ID: 17325
// Function ID: 17326
// Name: PlayableAnalytics
// Dependencies: [9818, 6183, 6181, 2]
// Exports: trackPlayableEvent

// Module 17325 (PlayableAnalytics)
import QuestContent from "QuestContent" /* 6181 */;
import AdCreativeType from "AdCreativeType" /* 6183 */;
import AnalyticsActions from "AnalyticsActions" /* 9818 */;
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
