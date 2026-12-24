// Module ID: 17805
// Function ID: 17806
// Name: QuestDockUnenrolledBackground
// Dependencies: [19, 6271, 17679, 21, 17713, 17673, 5916, 575, 17801, 17802, 9948, 17806, 2]

// Module 17805 (QuestDockUnenrolledBackground)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import QuestConstants from "QuestConstants" /* 6271 */;
import AnalyticsTypes from "AnalyticsTypes" /* 9948 */;
import QuestDockConstants from "QuestDockConstants" /* 17679 */;
import QuestDockVideoBackgroundDefault from "QuestDockVideoBackground" /* 17806 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const QuestsExperimentLocations = QuestConstants.QuestsExperimentLocations;
const expandedHeight = QuestDockConstants.QUEST_DOCK_LANDSCAPE_MEDIA_EXPANDED_HEIGHT;
const jsx = Fragment.jsx;
const memoResult = react.memo(function QuestDockUnenrolledBackground() {
  let handleAcceptQuest;
  let mimetype;
  let staticUrl;
  let tmp15;
  let url;
  let videoAsset;
  const obj = handleAcceptQuest(17713);
  const questDockQuest = obj.useQuestDockQuest();
  const obj2 = handleAcceptQuest(17673);
  const questDockHeroAsset = obj2.useQuestDockHeroAsset(questDockQuest);
  ({ videoAsset, staticUrl } = questDockHeroAsset);
  const obj3 = handleAcceptQuest(5916);
  const token = obj3.useToken(nativeDefault.colors.BACKGROUND_SURFACE_HIGH);
  const obj4 = handleAcceptQuest(17673);
  const hasWatchVideoOnMobileTasks = obj4.useHasWatchVideoOnMobileTasks(questDockQuest.config);
  const QuestBarStartQuestOnClickExperiment = handleAcceptQuest(17801).QuestBarStartQuestOnClickExperiment;
  const obj5 = { location: QuestsExperimentLocations.QUESTS_BAR_MOBILE };
  let tmp8 = QuestBarStartQuestOnClickExperiment.useConfig(obj5, { autoTrackExposure: hasWatchVideoOnMobileTasks }).enabled && hasWatchVideoOnMobileTasks;
  const tmpResult = handleAcceptQuest(17802);
  const questDockAcceptQuest = tmpResult.useQuestDockAcceptQuest();
  handleAcceptQuest = questDockAcceptQuest.handleAcceptQuest;
  const items = [handleAcceptQuest];
  const isEnrolling = questDockAcceptQuest.isEnrolling;
  const callback = react.useCallback(() => {
    handleAcceptQuest(AnalyticsTypes.QuestContentCTA.QUEST_BAR_HERO);
  }, items);
  const obj6 = { expandedHeight, imageUrl: staticUrl, videoUrl: url, videoMimetype: mimetype, gradientBaseColor: token, onPress: tmp15, disabled: tmp8 };
  url = undefined;
  const tmp11 = jsx;
  const tmp5Result = QuestDockVideoBackgroundDefault;
  if (videoAsset != null) {
    url = videoAsset.url;
  }
  mimetype = undefined;
  if (videoAsset != null) {
    mimetype = videoAsset.mimetype;
  }
  if (mimetype == null) {
    mimetype = null;
  }
  tmp15 = undefined;
  if (tmp8) {
    tmp15 = callback;
  }
  if (tmp8) {
    tmp8 = isEnrolling;
  }
  return tmp11(tmp5Result, obj6);
});
const result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockUnenrolledBackground.tsx");

export default memoResult;
