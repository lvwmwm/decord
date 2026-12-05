// Module ID: 17099
// Function ID: 17100
// Name: QuestDockUnenrolledBackground
// Dependencies: [19, 6078, 16986, 21, 575, 17018, 16980, 17100, 17096, 9705, 17101, 2]

// Module 17099 (QuestDockUnenrolledBackground)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import QuestConstants from "QuestConstants" /* 6078 */;
import AnalyticsTypes from "AnalyticsTypes" /* 9705 */;
import QuestDockConstants from "QuestDockConstants" /* 16986 */;
import QuestDockVideoBackgroundDefault from "QuestDockVideoBackground" /* 17101 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const QuestsExperimentLocations = QuestConstants.QuestsExperimentLocations;
const expandedHeight = QuestDockConstants.QUEST_DOCK_LANDSCAPE_MEDIA_EXPANDED_HEIGHT;
const jsx = Fragment.jsx;
const NEUTRAL_79 = nativeDefault.unsafe_rawColors.NEUTRAL_79;
const memoResult = react.memo(function QuestDockUnenrolledBackground() {
  let handleAcceptQuest;
  let mimetype;
  let staticUrl;
  let tmp9;
  let url;
  let videoAsset;
  const obj = handleAcceptQuest(17018);
  const questDockQuest = obj.useQuestDockQuest();
  const obj2 = handleAcceptQuest(16980);
  const questDockHeroAsset = obj2.useQuestDockHeroAsset(questDockQuest);
  ({ videoAsset, staticUrl } = questDockHeroAsset);
  const QuestBarStartQuestOnClickExperiment = handleAcceptQuest(17100).QuestBarStartQuestOnClickExperiment;
  const obj3 = { location: QuestsExperimentLocations.QUESTS_BAR_MOBILE };
  let enabled = QuestBarStartQuestOnClickExperiment.useConfig(obj3).enabled;
  const obj4 = handleAcceptQuest(17096);
  const questDockAcceptQuest = obj4.useQuestDockAcceptQuest();
  handleAcceptQuest = questDockAcceptQuest.handleAcceptQuest;
  const items = [handleAcceptQuest];
  const isEnrolling = questDockAcceptQuest.isEnrolling;
  const callback = react.useCallback(() => {
    handleAcceptQuest(AnalyticsTypes.QuestContentCTA.QUEST_BAR_HERO);
  }, items);
  const obj5 = { expandedHeight, imageUrl: staticUrl, videoUrl: url, videoMimetype: mimetype, gradientBaseColor: NEUTRAL_79, onPress: tmp9, disabled: enabled };
  url = undefined;
  const tmp5 = jsx;
  const tmp6 = QuestDockVideoBackgroundDefault;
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
  tmp9 = undefined;
  if (enabled) {
    tmp9 = callback;
  }
  if (enabled) {
    enabled = isEnrolling;
  }
  return tmp5(tmp6, obj5);
});
const result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockUnenrolledBackground.tsx");

export default memoResult;
