// Module ID: 17252
// Function ID: 17253
// Name: QuestDockInsetHeaderBody
// Dependencies: [19, 17, 6069, 17138, 21, 575, 5204, 14525, 14524, 17135, 17229, 17253, 1634, 17211, 17208, 5725, 5739, 1188, 2]
// Exports: QuestDockBodyQuestRewardTile, QuestDockBodyRewardTile

// Module 17252 (QuestDockInsetHeaderBody)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5725 */;
import QuestConstants from "QuestConstants" /* 6069 */;
import QuestRewardTileDefault from "QuestRewardTile" /* 14524 */;
import QuestDockRewardTileDefault from "QuestDockRewardTile" /* 14525 */;
import QuestDockHooks from "QuestDockHooks" /* 17135 */;
import QuestDockBlurredContentBackgroundDefault from "QuestDockBlurredContentBackground" /* 17208 */;
import PremiumRewardGradientDefault from "PremiumRewardGradient" /* 17211 */;
import reactDefault from "react" /* 17229 */;
import MobileQuestBarStandardCtaExperiment2 from "MobileQuestBarStandardCtaExperiment" /* 17253 */;
import react from "react" /* 19 */;
import QuestDockConstants from "QuestDockConstants" /* 17138 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5204 */;
import size from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let rect;
let rect1;
const View = react_native.View;
const QuestsExperimentLocations = QuestConstants.QuestsExperimentLocations;
const QUEST_DOCK_EXPANDED_PADDING_BOTTOM = QuestDockConstants.QUEST_DOCK_EXPANDED_PADDING_BOTTOM;
const QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL = QuestDockConstants.QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
const PX_80 = nativeDefault.space.PX_80;
let createStyles = createStyles_mod;
let obj = { rewardTile: obj2, wrapper: { flexGrow: 1, flexShrink: 0, justifyContent: "flex-end", paddingHorizontal: QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL, paddingBottom: QUEST_DOCK_EXPANDED_PADDING_BOTTOM, pointerEvents: "box-none" }, rewardContentContainer: { position: "relative" }, rewardContentWrapper: obj3, contentBadge: rect, rewardContent: { alignItems: "center", flexDirection: "row", gap: 16 }, rewardContentCopy: { flexGrow: 1, flexShrink: 1, gap: 4 }, premiumRewardPerkPill: { alignSelf: "flex-start" }, titleRow: obj4, questDockCtaWrapper: { marginTop: 12, paddingHorizontal: 4, paddingTop: 16, position: "relative" }, questDockCta: obj5, questDockCtaStandardRadius: obj6, questDockCtaRow: obj7, questDockCtaSaparator: rect1 };
obj2 = { borderRadius: nativeDefault.radii.lg };
createStyles = createStyles.createStyles;
obj3 = { borderRadius: nativeDefault.modules.mobile.QUEST_DOCK_BORDER_RADIUS, overflow: "hidden", padding: 8, paddingRight: 16 };
rect = { position: "absolute", top: -10, right: nativeDefault.space.PX_12, zIndex: 1 };
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, flexWrap: "wrap" };
obj5 = { borderRadius: nativeDefault.radii.round };
obj6 = { borderRadius: nativeDefault.modules.button.BORDER_RADIUS };
obj7 = { alignSelf: "stretch", flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
rect1 = { position: "absolute", left: -12, right: -12, top: 0, backgroundColor: nativeDefault.colors.BORDER_SUBTLE, height: 1, opacity: 1 };
let closure_10 = createStyles(obj);
const memoResult = react.memo(function QuestDockInsetHeaderBody(showBonusOrbsGradient) {
  let contentBadge;
  let ctaButtonVariant;
  let ctaLoading;
  let ctaText;
  let description;
  let items;
  let items1;
  let items2;
  let items3;
  let items4;
  let items5;
  let items6;
  let items7;
  let onCtaPress;
  let premiumRewardPerkPill;
  let renderCtaIcon;
  let renderCtaIconResult;
  let rewardTile;
  let secondaryCta;
  let title;
  let tmp9Result4;
  ({ premiumRewardPerkPill, contentBadge, ctaText, onCtaPress, renderCtaIcon, ctaButtonVariant } = showBonusOrbsGradient);
  ({ rewardTile, title, description } = showBonusOrbsGradient);
  if (ctaButtonVariant === undefined) {
    ctaButtonVariant = "primary";
  }
  ({ ctaLoading, secondaryCta } = showBonusOrbsGradient);
  if (ctaLoading === undefined) {
    ctaLoading = false;
  }
  let flag = showBonusOrbsGradient.showBonusOrbsGradient;
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_10();
  const obj = QuestDockHooks;
  const isQuestDockExpanded = obj.useIsQuestDockExpanded();
  let isVisibleToUser = react.useContext(reactDefault).isVisibleToUser;
  const MobileQuestBarStandardCtaExperiment = MobileQuestBarStandardCtaExperiment2.MobileQuestBarStandardCtaExperiment;
  const useConfig = MobileQuestBarStandardCtaExperiment.useConfig;
  const obj2 = { location: QuestsExperimentLocations.QUESTS_BAR_MOBILE };
  if (isVisibleToUser) {
    isVisibleToUser = isQuestDockExpanded;
  }
  if (isVisibleToUser) {
    isVisibleToUser = "shiny" === ctaButtonVariant;
  }
  const enabled = useConfig(obj2, { autoTrackExposure: isVisibleToUser }).enabled;
  const bottom = tmp5(1634)().bottom;
  const obj3 = { visible: flag, glow: true, style: items, children: items5 };
  items = [tmp.wrapper, ];
  const obj4 = { paddingBottom: Math.max(bottom, QUEST_DOCK_EXPANDED_PADDING_BOTTOM) };
  items[1] = obj4;
  const obj5 = { style: tmp.rewardContentContainer, children: items4 };
  const obj6 = { style: tmp.rewardContentWrapper, children: items1 };
  const tmp5Result = PremiumRewardGradientDefault;
  items1 = [metroImportDefault(QuestDockBlurredContentBackgroundDefault, {}), ];
  const obj7 = { style: tmp.rewardContent, children: items2 };
  items2 = [rewardTile, ];
  let tmp9Result = null != premiumRewardPerkPill;
  const obj8 = { style: tmp.rewardContentCopy, children: items3 };
  if (tmp9Result) {
    const obj9 = { style: tmp.premiumRewardPerkPill, children: premiumRewardPerkPill };
    tmp9Result = tmp9(tmp8, obj9);
  }
  items3 = [tmp9Result, , ];
  const obj10 = { style: tmp.titleRow, children: metroImportDefault(Text_Text.Text, { variant: "heading-sm/semibold", color: "mobile-text-heading-primary", children: title }) };
  items3[1] = metroImportDefault(View, obj10);
  items3[2] = metroImportDefault(Text_Text.Text, { color: "text-default", variant: "body-sm/normal", children: description });
  items2[1] = metroImportAll(View, obj8);
  items1[1] = metroImportAll(View, obj7);
  items4 = [metroImportAll(View, obj6), ];
  let tmp9Result3 = null != contentBadge;
  if (tmp9Result3) {
    const obj11 = { style: tmp.contentBadge, children: contentBadge };
    tmp9Result3 = tmp9(tmp8, obj11);
  }
  items4[1] = tmp9Result3;
  items5 = [metroImportAll(View, obj5), ];
  const obj12 = { style: tmp.questDockCtaWrapper, children: items6 };
  items6 = [, ];
  const obj13 = { style: tmp.questDockCtaSaparator };
  items6[0] = metroImportDefault(View, obj13);
  const obj14 = { style: tmp.questDockCtaRow, children: items7 };
  items7 = [secondaryCta, ];
  if ("primary" === ctaButtonVariant) {
    const obj15 = { variant: "primary", grow: true, onPress: onCtaPress, loading: ctaLoading, icon: renderCtaIconResult, text: ctaText };
    renderCtaIconResult = undefined;
    const Button = tmp2(5739).Button;
    if (renderCtaIcon != null) {
      renderCtaIconResult = renderCtaIcon();
    }
    tmp9Result4 = tmp9(Button, obj15);
  } else {
    const obj16 = { style: enabled ? tmp.questDockCtaStandardRadius : tmp.questDockCta, onPress: onCtaPress, loading: ctaLoading, renderIcon: renderCtaIcon, text: ctaText, shineDisabled: !isQuestDockExpanded };
    tmp9Result4 = tmp9(tmp2(1188).ShinyButton, obj16);
  }
  items7[1] = tmp9Result4;
  items6[1] = metroImportAll(View, obj14);
  items5[1] = metroImportAll(View, obj12);
  return metroImportAll(tmp5Result, obj3);
});
const result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockInsetHeaderBody.tsx");

export default memoResult;
export function QuestDockBodyRewardTile(arg0) {
  let tmp;
  const obj = { height: PX_80, width: PX_80, style: tmp.rewardTile };
  tmp = closure_10();
  const tmp2 = QuestDockRewardTileDefault;
  const merged = Object.assign(arg0);
  return metroImportDefault(tmp2, obj);
}
export function QuestDockBodyQuestRewardTile(arg0) {
  let tmp;
  const obj = { height: PX_80, width: PX_80, style: tmp.rewardTile };
  tmp = closure_10();
  const tmp2 = QuestRewardTileDefault;
  const merged = Object.assign(arg0);
  return metroImportDefault(tmp2, obj);
}
