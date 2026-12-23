// Module ID: 17777
// Function ID: 17778
// Name: QuestDockUnenrolledHeader
// Dependencies: [19, 17, 6271, 17667, 1082, 21, 575, 5398, 17701, 17664, 17686, 6274, 9945, 6214, 5405, 17661, 17778, 5925, 1114, 17729, 10044, 6121, 17781, 17782, 17783, 17668, 1662, 5936, 14999, 2]

// Module 17777 (QuestDockUnenrolledHeader)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1082 */;
import intl2 from "intl" /* 1114 */;
import _mod1662 from "module_1662" /* 1662 */;
import Text_Text from "Text/Text" /* 5925 */;
import spring_spring from "spring/spring" /* 5936 */;
import FastImageDefault from "FastImage" /* 6121 */;
import useThemeDefault from "useTheme" /* 6214 */;
import QuestConstants from "QuestConstants" /* 6271 */;
import QuestTypes from "QuestTypes" /* 6274 */;
import AnalyticsTypes from "AnalyticsTypes" /* 9945 */;
import QuestRewardTileDefault from "QuestRewardTile" /* 14999 */;
import QuestDockGestureContext from "QuestDockGestureContext" /* 17668 */;
import QuestDisclosureModalActionCreatorsDefault from "QuestDisclosureModalActionCreators" /* 17686 */;
import QuestDockCreativeContext from "QuestDockCreativeContext" /* 17701 */;
import QuestGameLogotypeDefault from "QuestGameLogotype" /* 17729 */;
import QuestDockBackgroundBlurHeaderDefault from "QuestDockBackgroundBlurHeader" /* 17783 */;
import react from "react" /* 19 */;
import QuestDockConstants from "QuestDockConstants" /* 17667 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const _modDef1662 = _mod1662;
let num, obj1, tmp2;

let QUEST_DOCK_COLLAPSED_HEADER_PADDING_LEFT;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let obj2;
let size;
function QuestDockAdvertiserAsset(assetUrl) {
  let obj2;
  assetUrl = assetUrl.assetUrl;
  const tmp = closure_13();
  const obj = { style: tmp.advertiserAsset, accessible: false, importantForAccessibility: "no-hide-descendants", children: metroImportDefault(FastImageDefault, obj2) };
  obj2 = { source: { uri: assetUrl }, style: tmp.advertiserAsset, resizeMode: "contain", accessible: false };
  return metroImportDefault(View, obj);
}
function QuestDockHeaderRewardTile() {
  let items2;
  let obj3;
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  let tmp = closure_13();
  let obj = QuestDockCreativeContext;
  const questDockQuest = obj.useQuestDockQuest();
  const activeQuestDockMode = react.useContext(QuestDockGestureContext.QuestDockGestureContext).activeQuestDockMode;
  const items = [closure_15, , , , ];
  const useAnimatedStyle = _mod1662.useAnimatedStyle;
  _mod1662;
  items[1] = spring_spring.withSpring;
  items[2] = activeQuestDockMode;
  items[3] = EXPANDED;
  items[4] = hasOwnProperty;
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp5, tmp6, tmp7, tmp8, tmp9] = items;
  class QuestDockUnenrolledHeaderTsx1 {
    constructor() {
      tmp = closure_0;
      num = 1;
      if (closure_1.get() === closure_2) {
        num = 0;
      }
      obj = { opacity: tmp(num, closure_3) };
      return obj;
    }
  }
  const items1 = [tmp6, tmp7, tmp8, tmp9];
  QuestDockUnenrolledHeaderTsx1.__closure = items1;
  QuestDockUnenrolledHeaderTsx1.__workletHash = 10602919919530;
  QuestDockUnenrolledHeaderTsx1.__initData = tmp5;
  const obj2 = { style: tmp.squareAsset, accessible: false, importantForAccessibility: "no-hide-descendants", children: metroImportDefault(View, obj3) };
  const animatedStyle = useAnimatedStyle(QuestDockUnenrolledHeaderTsx1);
  obj3 = { style: items2, children: metroImportDefault(QuestRewardTileDefault, size) };
  items2 = [tmp.squareAssetOverlay, animatedStyle];
  View = _modDef1662.View;
  size = { quest: questDockQuest, height: PX_40, width: PX_40, withAnimation: false };
  return metroImportDefault(View, obj2);
}
function QuestDockRewardLogotype(children) {
  let tmp3;
  let tmp4;
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  children = children.children;
  const activeQuestDockMode = react.useContext(QuestDockGestureContext.QuestDockGestureContext).activeQuestDockMode;
  let items = [closure_17, activeQuestDockMode, EXPANDED, PX_10, closure_11, , ];
  const useAnimatedStyle = _mod1662.useAnimatedStyle;
  items[5] = spring_spring.withSpring;
  items[6] = hasOwnProperty;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  [tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9] = items;
  class QuestDockUnenrolledHeaderTsx2 {
    constructor() {
      num = 0;
      if (closure_0.get() === closure_1) {
        tmp = closure_2;
        tmp2 = closure_3;
        num = closure_2 - closure_3;
      }
      obj = { transform: null };
      obj1 = { translateX: closure_4(num, closure_5) };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items1 = [tmp4, tmp5, tmp6, tmp7, tmp8, tmp9];
  QuestDockUnenrolledHeaderTsx2.__closure = items1;
  QuestDockUnenrolledHeaderTsx2.__workletHash = 9459189346666;
  QuestDockUnenrolledHeaderTsx2.__initData = tmp3;
  const style = useAnimatedStyle(QuestDockUnenrolledHeaderTsx2);
  return metroImportDefault(_modDef1662.View, { style, children });
}
function QuestDockOrbAmountCopy(orbCount) {
  let intl;
  orbCount = orbCount.orbCount;
  const obj = { style: closure_13().getRewardLabel, variant: "body-sm/medium", color: "interactive-text-active", lineClamp: 1, children: intl.format(intl2.t.QVBTlz, { orbCount }) };
  const Text = Text_Text.Text;
  intl = intl2.intl;
  return metroImportDefault(Text, obj);
}
let View = react_native.View;
const QuestDockMode = QuestConstants.QuestDockMode;
({ QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED: hasOwnProperty, QUEST_DOCK_COLLAPSED_HEADER_PADDING_LEFT } = QuestDockConstants);
const ThemeTypes = Constants.ThemeTypes;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
const PX_160 = nativeDefault.space.PX_160;
const PX_40 = nativeDefault.space.PX_40;
const PX_8 = nativeDefault.space.PX_8;
const PX_10 = nativeDefault.space.PX_10;
let closure_11 = QUEST_DOCK_COLLAPSED_HEADER_PADDING_LEFT + PX_40 + PX_8;
const EXPANDED = QuestDockMode.EXPANDED;
let createStyles = createStyles_mod;
let obj = { advertiserAsset: size, squareAsset: { width: PX_40, height: PX_40, marginRight: PX_8, alignItems: "center", justifyContent: "center" }, squareAssetOverlay: { position: "absolute" }, primaryContent: { alignItems: "center", flexDirection: "row" }, advertiserContent: obj2, advertiserName: { flex: 1, maxWidth: PX_160 }, wreathImage: { height: 35, marginRight: 4, width: 35 }, logo: { marginTop: 4 }, getRewardLabel: { opacity: 0.7 }, advertiserNameText: { lineHeight: 16 } };
size = { height: nativeDefault.space.PX_40, width: nativeDefault.space.PX_40, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BLACK, overflow: "hidden" };
createStyles = createStyles.createStyles;
obj2 = { flex: 1, flexShrink: 1, gap: nativeDefault.space.PX_8 };
let closure_13 = createStyles(obj);
let closure_15 = { code: "(function QuestDockUnenrolledHeaderTsx1(){let[withSpring,activeQuestDockMode,QUEST_DOCK_MODE_EXPANDED,QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED]=this.__closure;return{opacity:withSpring(activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?0:1,QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED)};})" };
let closure_17 = { code: "(function QuestDockUnenrolledHeaderTsx2(){let[activeQuestDockMode,QUEST_DOCK_MODE_EXPANDED,REWARD_LOGOTYPE_EXPANDED_INSET,REWARD_LOGOTYPE_COLLAPSED_LEFT,withSpring,QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED]=this.__closure;let translateX=0;if(activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED){translateX=REWARD_LOGOTYPE_EXPANDED_INSET-REWARD_LOGOTYPE_COLLAPSED_LEFT;}return{transform:[{translateX:withSpring(translateX,QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED)}]};})" };
const memoResult = react.memo(function QuestDockUnenrolledHeader(squareAsset) {
  let LIGHT;
  let intl;
  let items2;
  let obj10;
  let obj14;
  let prop;
  let str5;
  let tmp10;
  let tmp15;
  let tmp15Result3;
  let tmp15Result4;
  let tmp16;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmpResult2;
  let str = squareAsset.squareAsset;
  if (str === undefined) {
    str = "default";
  }
  let str2 = squareAsset.rewardMessage;
  if (str2 === undefined) {
    str2 = "generic";
  }
  const orbCount = squareAsset.orbCount;
  let questCreative;
  let obj = questCreative(17701);
  const questDockQuest = obj.useQuestDockQuest();
  let obj2 = questCreative(17701);
  questCreative = obj2.useQuestCreative(questDockQuest);
  const obj3 = questCreative(17664);
  const items = [questCreative];
  const actionSheetPressHandler = obj3.useActionSheetPressHandler(questCreative);
  const callback = react.useCallback(() => {
    const obj2 = { creative: questCreative, isTargetedDisclosure: true, trackingCtx: { content: QuestTypes.QuestContent.QUEST_BAR_MOBILE, ctaContent: AnalyticsTypes.QuestContentCTA.CONTEXT_MENU_OPEN_DISCLOSURE, sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE } };
    const obj = QuestDisclosureModalActionCreatorsDefault;
    ({ content: QuestTypes.QuestContent.QUEST_BAR_MOBILE, ctaContent: AnalyticsTypes.QuestContentCTA.CONTEXT_MENU_OPEN_DISCLOSURE, sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE });
    obj.showModal(obj2);
  }, items);
  const tmp8 = useThemeDefault();
  const obj4 = questCreative(5405);
  if (obj4.isThemeDark(tmp8)) {
    LIGHT = tmp9.DARK;
    tmp10 = tmp9;
  } else {
    LIGHT = tmp9.LIGHT;
    tmp10 = tmp9;
  }
  const tmp11 = closure_13();
  const tmpResult = questCreative(17661);
  const questGameLogotypeAssetUrl = tmpResult.useQuestGameLogotypeAssetUrl(questDockQuest);
  if ("bountyIllustration" === str2) {
    tmp16 = closure_7(tmp7(17778), {});
    tmp15 = closure_7;
  } else {
    if ("orbAmount" === str2) {
      if (null != orbCount) {
        const obj5 = { orbCount };
        tmp16 = closure_7(QuestDockOrbAmountCopy, obj5);
        tmp15 = closure_7;
      }
    }
    tmp15 = closure_7;
    const obj6 = { style: tmp11.getRewardLabel, variant: "body-sm/medium", color: "interactive-text-active", children: intl.string(questCreative(1114).t["3mgEQf"]) };
    const Text = tmp(5925).Text;
    intl = tmp(1114).intl;
    tmp16 = closure_7(Text, obj6);
  }
  const obj7 = { assetUrl: questGameLogotypeAssetUrl, height: 36, maxWidth: 120, style: tmp11.logo };
  const tmp15Result = tmp15(QuestGameLogotypeDefault, obj7);
  if ("advertiser" === str) {
    const obj8 = { assetUrl: tmpResult2.getQuestAsset(questDockQuest, questCreative(10044).QuestAssetType.GAME_TILE, LIGHT).url };
    tmpResult2 = questCreative(10044);
    tmp15Result3 = tmp15(QuestDockAdvertiserAsset, obj8);
    const obj9 = { style: tmp11.advertiserName, children: tmp15(questCreative(5925).Text, obj10) };
    obj10 = { variant: "body-sm/semibold", color: "text-strong", lineClamp: 2, style: tmp11.advertiserNameText, children: questDockQuest.config.messages.gamePublisher };
    tmp15Result4 = tmp15(View, obj9);
  } else if ("reward" === str) {
    tmp15Result3 = tmp15(QuestDockHeaderRewardTile, {});
    const obj11 = { children: tmp15Result };
    tmp15Result4 = tmp15(QuestDockRewardLogotype, obj11);
  } else {
    let tmp7Result3;
    const tmp7Result = FastImageDefault;
    if (LIGHT === tmp10.DARK) {
      tmp7Result3 = tmp7(17781);
    } else {
      tmp7Result3 = tmp7(17782);
    }
    const obj12 = { source: tmp7Result3, resizeMode: "contain", style: tmp11.wreathImage };
    tmp15Result3 = tmp15(tmp7Result, obj12);
    tmp15Result4 = tmp15Result;
  }
  const questBarHeroBlurhash = questDockQuest.config.assets.questBarHeroBlurhash;
  const tmp7Result4 = QuestDockBackgroundBlurHeaderDefault;
  const obj13 = { blurHash: questBarHeroBlurhash, collapsedContent: tmp16, secondaryContentWidth: prop, secondaryContentLayout: str5, withPressableDisclosure: true, onDisclosurePress: callback, onSubmenuPress: actionSheetPressHandler, children: tmp32(tmp33, obj14) };
  prop = undefined;
  if ("bountyIllustration" === str2) {
    prop = tmp(17778).QUEST_DOCK_BOUNTY_ILLUSTRATION_RESERVED_WIDTH;
  }
  str5 = "overlay";
  if ("advertiser" === str) {
    str5 = "inline";
  }
  const primaryContent = tmp11.primaryContent;
  tmp32 = closure_8;
  tmp33 = View;
  if ("advertiser" === str) {
    const items1 = [primaryContent, tmp11.advertiserContent];
    tmp34 = items1;
  } else {
    tmp34 = primaryContent;
  }
  obj14 = { style: tmp34, children: items2 };
  items2 = [tmp15Result3, tmp15Result4];
  return tmp15(tmp7Result4, obj13);
});
size = size_mod;
const result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockUnenrolledHeader.tsx");

export default memoResult;
