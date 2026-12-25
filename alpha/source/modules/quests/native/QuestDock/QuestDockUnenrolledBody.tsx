// Module ID: 17801
// Function ID: 17802
// Name: QuestDockUnenrolledBody
// Dependencies: [19, 17, 6271, 21, 5398, 575, 17757, 8142, 17714, 17780, 17677, 17674, 17802, 17803, 9948, 9931, 10072, 10070, 10054, 10055, 15013, 6274, 9928, 10074, 17804, 17761, 1114, 8275, 15503, 10057, 2]

// Module 17801 (QuestDockUnenrolledBody)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import QuestConstants from "QuestConstants" /* 6271 */;
import QuestTypes from "QuestTypes" /* 6274 */;
import PlayIcon2 from "PlayIcon" /* 8142 */;
import QuestUtils from "QuestUtils" /* 9928 */;
import AnalyticsTypes from "AnalyticsTypes" /* 9948 */;
import QuestPlatformUtils from "QuestPlatformUtils" /* 10074 */;
import QuestDockBlurredContentBackgroundDefault from "QuestDockBlurredContentBackground" /* 17757 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
let size;
function QuestDockHeroPlayButton() {
  let items;
  const obj = { pointerEvents: "none", style: closure_8().playButtonWrapper, children: items };
  items = [metroRequire(QuestDockBlurredContentBackgroundDefault, { blurTheme: "light" }), ];
  const obj2 = { color: nativeDefault.colors.WHITE };
  const PlayIcon = PlayIcon2.PlayIcon;
  items[1] = metroRequire(PlayIcon, obj2);
  return metroImportDefault(View, obj);
}
const View = react_native.View;
const QuestsExperimentLocations = QuestConstants.QuestsExperimentLocations;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let obj = { playButtonWrapper: size };
size = { alignItems: "center", justifyContent: "center", borderRadius: nativeDefault.radii.round, overflow: "hidden", width: 60, height: 60 };
let closure_8 = createStyles.createStyles(obj);
const memoResult = react.memo(function QuestDockUnenrolledBody() {
  let QuestDockBodyQuestRewardTile;
  let getQuestImpressionId;
  let handleAcceptQuest;
  let intl;
  let isEnrolling;
  let obj14;
  let obj16;
  let primaryCtaCopy;
  let questDockQuest;
  let tmp18Result3;
  let tmp18Result4;
  let tmpResult2;
  let obj = questDockQuest(getQuestImpressionId[8]);
  questDockQuest = obj.useQuestDockQuest();
  let obj2 = react;
  const isRendered = react.useContext(handleAcceptQuest(getQuestImpressionId[9])).isRendered;
  const obj3 = questDockQuest(getQuestImpressionId[10]);
  let isQuestDockExpanded = obj3.useIsQuestDockExpanded();
  const obj4 = questDockQuest(getQuestImpressionId[11]);
  const hasWatchVideoOnMobileTasks = obj4.useHasWatchVideoOnMobileTasks(questDockQuest.config);
  const QuestBarStartQuestOnClickExperiment = questDockQuest(getQuestImpressionId[12]).QuestBarStartQuestOnClickExperiment;
  const obj5 = { location: QuestsExperimentLocations.QUESTS_BAR_MOBILE };
  const enabled = QuestBarStartQuestOnClickExperiment.useConfig(obj5, { autoTrackExposure: hasWatchVideoOnMobileTasks }).enabled;
  const obj6 = questDockQuest(getQuestImpressionId[13]);
  const questDockAcceptQuest = obj6.useQuestDockAcceptQuest();
  handleAcceptQuest = questDockAcceptQuest.handleAcceptQuest;
  const items = [handleAcceptQuest];
  ({ isEnrolling, primaryCtaCopy } = questDockAcceptQuest);
  const callback = react.useCallback(() => {
    handleAcceptQuest(AnalyticsTypes.QuestContentCTA.ACCEPT_QUEST);
  }, items);
  const obj7 = questDockQuest(getQuestImpressionId[15]);
  const questTaskDetails = obj7.useQuestTaskDetails(questDockQuest);
  const obj8 = questDockQuest(getQuestImpressionId[16]);
  getQuestImpressionId = obj8.useGetQuestImpressionId();
  const QuestMobileBarSecondaryCtaExperiment = questDockQuest(getQuestImpressionId[17]).QuestMobileBarSecondaryCtaExperiment;
  const obj9 = { location: QuestsExperimentLocations.QUESTS_BAR_MOBILE };
  const enabled2 = QuestMobileBarSecondaryCtaExperiment.useConfig(obj9).enabled;
  const obj10 = questDockQuest(getQuestImpressionId[18]);
  const questOrbMultiplierEligibility = obj10.useQuestOrbMultiplierEligibility();
  const obj11 = questDockQuest(getQuestImpressionId[15]);
  const shouldShowBonusOrbsUX = obj11.useShouldShowBonusOrbsUX(questDockQuest, questOrbMultiplierEligibility);
  const tmp14 = shouldShowBonusOrbsUX && questOrbMultiplierEligibility === questDockQuest(getQuestImpressionId[19]).QuestOrbMultiplierEligibilityType.NITRO;
  const items1 = [questDockQuest];
  const tmpResult = questDockQuest(getQuestImpressionId[20]);
  const obj12 = { quest: questDockQuest, location: QuestsExperimentLocations.QUESTS_BAR_MOBILE, taskDetails: questTaskDetails, sourceQuestContent: questDockQuest(getQuestImpressionId[21]).QuestContent.QUEST_BAR_MOBILE };
  const questsInstructionsToWinReward = tmpResult.useQuestsInstructionsToWinReward(obj12);
  const items2 = [questDockQuest, getQuestImpressionId];
  const callback1 = obj2.useCallback(() => {
    const obj = QuestUtils;
    return obj.getPrimaryCtaIcon(questDockQuest, true);
  }, items1);
  const callback2 = obj2.useCallback(() => {
    const obj = QuestPlatformUtils;
    const obj2 = { content: QuestTypes.QuestContent.QUEST_BAR_MOBILE, ctaContent: AnalyticsTypes.QuestContentCTA.OPEN_GAME_LINK, impressionId: getQuestImpressionId(), sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE };
    obj.openGameLinkDirectly(questDockQuest, obj2);
  }, items2);
  let tmp18Result;
  const tmp4Result = handleAcceptQuest(getQuestImpressionId[24]);
  if (enabled) {
    if (hasWatchVideoOnMobileTasks) {
      tmp18Result = tmp18(QuestDockHeroPlayButton, {});
    }
  }
  let tmp22 = !isQuestDockExpanded;
  const obj13 = { heroOverlay: tmp18Result, rewardTile: closure_6(QuestDockBodyQuestRewardTile, obj14), premiumRewardPerkPill: tmp18Result3, title: intl.format(questDockQuest(getQuestImpressionId[26]).t.EQa7os, obj16), description: questsInstructionsToWinReward, ctaText: primaryCtaCopy, onCtaPress: callback, renderCtaIcon: callback1, ctaButtonVariant: "shiny", ctaLoading: isEnrolling, showBonusOrbsGradient: tmp14, secondaryCta: tmp18Result4 };
  QuestDockBodyQuestRewardTile = tmp(tmp2[24]).QuestDockBodyQuestRewardTile;
  if (isQuestDockExpanded) {
    tmp22 = !isRendered;
  }
  obj14 = { paused: tmp22, quest: questDockQuest, withAnimation: isQuestDockExpanded };
  if (isQuestDockExpanded) {
    isQuestDockExpanded = isRendered;
  }
  tmp18Result3 = undefined;
  if (shouldShowBonusOrbsUX) {
    const obj15 = { questId: questDockQuest.config.id, orbMultiplierEligibility: questOrbMultiplierEligibility };
    tmp18Result3 = tmp18(tmp(tmp2[25]).QuestOrbMultiplierPerkPill, obj15);
  }
  intl = tmp(tmp2[26]).intl;
  tmp18Result4 = undefined;
  obj16 = { questName: questDockQuest.config.messages.questName };
  if (enabled2) {
    const obj17 = { variant: "secondary", size: "md", icon: handleAcceptQuest(getQuestImpressionId[28]), accessibilityLabel: tmpResult2.getExternalCtaLabel(questDockQuest), onPress: callback2 };
    const IconButton = tmp(tmp2[27]).IconButton;
    tmpResult2 = questDockQuest(getQuestImpressionId[29]);
    tmp18Result4 = tmp18(IconButton, obj17);
  }
  return closure_6(tmp4Result, obj13);
});
size = size_mod;
const result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockUnenrolledBody.tsx");

export default memoResult;
