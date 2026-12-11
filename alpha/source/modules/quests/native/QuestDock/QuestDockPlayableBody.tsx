// Module ID: 17335
// Function ID: 17336
// Name: QuestDockPlayableBody
// Dependencies: [5, 19, 6106, 21, 17295, 17236, 17201, 17208, 9869, 7666, 9734, 9835, 6113, 9746, 6109, 17336, 9871, 17318, 9856, 17332, 1113, 8100, 15120, 2]

// Module 17335 (QuestDockPlayableBody)
import Fragment from "Fragment" /* 21 */;
import QuestConstants from "QuestConstants" /* 6106 */;
import QuestTypes from "QuestTypes" /* 6109 */;
import AdCreativeType from "AdCreativeType" /* 6113 */;
import AnalyticsTypes from "AnalyticsTypes" /* 9746 */;
import QuestPlatformUtils from "QuestPlatformUtils" /* 9871 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const QuestDockMode = QuestConstants.QuestDockMode;
const jsx = Fragment.jsx;
const memoResult = react.memo(function QuestDockPlayableBody() {
  let IconButton;
  let getQuestImpressionId;
  let intl;
  let intl2;
  let obj6;
  let obj7;
  let questDockPlayable;
  let setRestingQuestDockMode;
  let tmp11;
  let tmp = setRestingQuestDockMode;
  const tmp2 = getQuestImpressionId;
  const isRendered = react.useContext(setRestingQuestDockMode(getQuestImpressionId[4])).isRendered;
  let obj = questDockPlayable(getQuestImpressionId[5]);
  questDockPlayable = obj.useQuestDockPlayable();
  let obj2 = questDockPlayable(getQuestImpressionId[6]);
  let isQuestDockExpanded = obj2.useIsQuestDockExpanded();
  setRestingQuestDockMode = react.useContext(questDockPlayable(getQuestImpressionId[7]).QuestDockExternalCoordinationContext).setRestingQuestDockMode;
  let obj3 = questDockPlayable(getQuestImpressionId[8]);
  getQuestImpressionId = obj3.useGetQuestImpressionId();
  const analyticsLocations = setRestingQuestDockMode(getQuestImpressionId[9])().analyticsLocations;
  const items = [questDockPlayable, analyticsLocations, getQuestImpressionId, setRestingQuestDockMode];
  const items1 = [, , ];
  ({ id: arr2[0], cta: arr2[1] } = questDockPlayable);
  items1[2] = getQuestImpressionId;
  const callback = react.useCallback(analyticsLocations(function*(arg0, value) {
    let v1;
    let v3;
    if (questDockPlayable === 2) {
      questDockPlayable = 3;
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
        questDockPlayable = 2;
        if (0 === setRestingQuestDockMode) {
          if (arg0 === 1) {
            questDockPlayable = 3;
            throw value;
          } else if (arg0 === 2) {
            questDockPlayable = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            const tmp9 = getQuestImpressionId();
            const obj4 = { type: questDockPlayable(getQuestImpressionId[11]).AdUserActionType.CLICK_INTERNAL, adCreativeType: questDockPlayable(getQuestImpressionId[12]).AdCreativeType.PLAYABLE, adCreativeId: questDockPlayable.id, questContentCTA: questDockPlayable(getQuestImpressionId[13]).QuestContentCTA.LAUNCH_MOBILE_ACTIVITY, surfaceId: questDockPlayable(getQuestImpressionId[14]).QuestContent.QUEST_BAR_MOBILE, sourceQuestContent: questDockPlayable(getQuestImpressionId[14]).QuestContent.QUEST_BAR_MOBILE, impressionId: tmp9 };
            const captureAdUserAction = questDockPlayable(getQuestImpressionId[10]).captureAdUserAction;
            const tmp12 = questDockPlayable(getQuestImpressionId[10]);
            captureAdUserAction(obj4);
            setRestingQuestDockMode(constants.COLLAPSED);
            setRestingQuestDockMode = 1;
            questDockPlayable = 1;
            const obj5 = { value: setRestingQuestDockMode(getQuestImpressionId[15])(questDockPlayable, analyticsLocations, tmp9), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          questDockPlayable = 3;
          throw value;
        } else if (arg0 === 2) {
          questDockPlayable = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          questDockPlayable = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp4) {
        questDockPlayable = 3;
        throw tmp4;
      }
    }
  }), items);
  let tmp9 = jsx;
  const callback1 = react.useCallback(() => {
    const openAdGameLinkDirectly = QuestPlatformUtils.openAdGameLinkDirectly;
    const obj = { adContentId: questDockPlayable.id, adCreativeType: AdCreativeType.AdCreativeType.PLAYABLE, cta: questDockPlayable.cta };
    const obj2 = { content: QuestTypes.QuestContent.QUEST_BAR_MOBILE, ctaContent: AnalyticsTypes.QuestContentCTA.OPEN_GAME_LINK, impressionId: getQuestImpressionId(), sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE };
    const result = openAdGameLinkDirectly(obj, obj2);
  }, items1);
  const tmp10 = setRestingQuestDockMode(getQuestImpressionId[17]);
  let obj4 = { assetUrl: setRestingQuestDockMode(getQuestImpressionId[18]), isAnimatedAsset: true, paused: tmp11, withAnimation: isQuestDockExpanded };
  const QuestDockBodyRewardTile = questDockPlayable(getQuestImpressionId[17]).QuestDockBodyRewardTile;
  tmp11 = !isQuestDockExpanded;
  if (isQuestDockExpanded) {
    tmp11 = !isRendered;
  }
  if (isQuestDockExpanded) {
    isQuestDockExpanded = isRendered;
  }
  let obj5 = { rewardTile: tmp9(QuestDockBodyRewardTile, obj4), contentBadge: tmp9(tmp(tmp2[19]), {}), title: questDockPlayable.productName, description: intl.string(tmp3(tmp2[20]).t.vGP84Q), ctaText: intl2.formatToPlainString(tmp3(tmp2[20]).t.dPT1o7, obj6), onCtaPress: callback, ctaButtonVariant: "primary", secondaryCta: tmp9(IconButton, obj7) };
  intl = tmp3(tmp2[20]).intl;
  intl2 = tmp3(tmp2[20]).intl;
  obj6 = { seconds: questDockPlayable.rewardTimerSeconds };
  obj7 = { variant: "secondary-overlay", size: "md", icon: tmp(tmp2[22]), accessibilityLabel: questDockPlayable.cta.buttonLabel, onPress: callback1 };
  IconButton = tmp3(tmp2[21]).IconButton;
  return tmp9(tmp10, obj5);
});
let result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockPlayableBody.tsx");

export default memoResult;
