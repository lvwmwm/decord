// Module ID: 16691
// Function ID: 16692
// Name: PlayableAnalytics
// Dependencies: [8384, 6879, 6877, 2]
// Exports: trackPlayableEvent

// Module 16691 (PlayableAnalytics)
import QuestContent from "QuestContent" /* 6877 */;
import AdCreativeType from "AdCreativeType" /* 6879 */;
import AnalyticsActions from "AnalyticsActions" /* 8384 */;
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
