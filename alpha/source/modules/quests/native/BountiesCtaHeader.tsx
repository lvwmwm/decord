// Module ID: 17609
// Function ID: 17610
// Name: BountiesCtaHeader
// Dependencies: [109, 19, 17, 5399, 9894, 6271, 21, 575, 5944, 5398, 504, 9142, 17586, 10044, 5939, 1114, 5925, 17596, 6278, 9934, 6274, 9945, 17531, 17533, 17610, 17611, 1189, 17612, 17613, 5431, 17142, 15006, 2]

// Module 17609 (BountiesCtaHeader)
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1114 */;
import Text_Text from "Text/Text" /* 5925 */;
import components_Button_Button from "components/Button/Button" /* 5939 */;
import ButtonConstants from "ButtonConstants" /* 5944 */;
import QuestTypes from "QuestTypes" /* 6274 */;
import AdCreativeType from "AdCreativeType" /* 6278 */;
import common_Video from "common/Video" /* 9142 */;
import AnalyticsActions from "AnalyticsActions" /* 9934 */;
import AnalyticsTypes from "AnalyticsTypes" /* 9945 */;
import AssetUtils from "AssetUtils" /* 10044 */;
import BountiesModalActionCreatorsDefault from "BountiesModalActionCreators" /* 17531 */;
import BountiesModalTypes from "BountiesModalTypes" /* 17533 */;
import _modDef17586 from "module_17586" /* 17586 */;
import openBountiesNuxPromoSheetDefault from "openBountiesNuxPromoSheet" /* 17596 */;
import BountiesBannerBackgroundDefault from "BountiesBannerBackground" /* 17610 */;
import _modDef17611 from "module_17611" /* 17611 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import AdContentSeenStore from "AdContentSeenStore" /* 9894 */;
import QuestConstants from "QuestConstants" /* 6271 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let c10;
let closure_12;
let map1;
let metroImportDefault;
let metroRequire;
let unpackModuleId;
function StarfieldBackground(isInView) {
  let obj3;
  let result;
  let useReducedMotion;
  isInView = isInView.isInView;
  const items = [AccessibilityStore];
  const obj = get_initialized;
  let stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const obj2 = { source: obj3, poster: result, posterResizeMode: "cover", style: metroRequire.absoluteFillObject, resizeMode: "cover", muted: true, disableFocus: true, preventsDisplaySleepDuringVideoPlayback: false, paused: stateFromStores, importantForAccessibility: "no-hide-descendants" };
  obj3 = { uri: _modDef17586 };
  const VideoComponent = common_Video.VideoComponent;
  const obj4 = AssetUtils;
  result = obj4.convertVideoToFirstFrameImageWithMediaProxy(_modDef17586);
  const tmp2 = authStore2;
  if (!stateFromStores) {
    stateFromStores = !isInView;
  }
  return tmp2(VideoComponent, obj2);
}
function StartEarningOrbsButton(onPress) {
  let intl;
  onPress = onPress.onPress;
  const obj = { grow: true, size: "md", variant: "primary-overlay", text: intl.string(intl3.t["1kkbKw"]), onPress };
  const Button = components_Button_Button.Button;
  intl = intl3.intl;
  return authStore2(Button, obj);
}
function BountiesCtaDescription() {
  let Text;
  let intl;
  let obj2;
  let obj3;
  let obj = { style: closure_15().description, children: authStore2(Text, obj2) };
  obj2 = { variant: "body-sm/medium", color: "text-subtle", children: intl.format(intl3.t["FlR14/"], obj3) };
  Text = Text_Text.Text;
  intl = intl3.intl;
  obj3 = {
    learnMoreHook(children, arg1) {
      const obj = { variant: "body-sm/medium", color: "text-link", accessible: true, accessibilityRole: "link", onPress: openBountiesNuxPromoSheetDefault, children };
      const Text = require("Text/Text").Text;
      return closure_1_12(Text, obj, arg1);
    }
  };
  return authStore2(metroImportDefault, obj);
}
function BountiesEmptyCard(arg0) {
  let containerRef;
  let emptyLearnMore;
  let intl;
  let intl2;
  let isInView;
  let items;
  let obj4;
  ({ containerRef, isInView } = arg0);
  const tmp = closure_15();
  _require = tmp;
  let obj = { ref: containerRef, style: tmp.emptyCard, children: items };
  items = [closure_12(StarfieldBackground, { isInView }), , , ];
  const obj2 = { variant: "body-md/semibold", color: "text-strong", children: intl.string(require("intl").t["4nwvXG"]) };
  const Heading = require("Text/Text").Heading;
  intl = require("intl").intl;
  items[1] = closure_12(Heading, obj2);
  const obj3 = { variant: "body-sm/medium", color: "text-default", children: intl2.format(require("intl").t.PfRDXa, obj4) };
  let Text = require("Text/Text").Text;
  intl2 = require("intl").intl;
  obj4 = {
    learnMoreHook(children, arg1) {
      const obj = { variant: "body-sm/medium", color: "text-default", style: emptyLearnMore.emptyLearnMore, accessible: true, accessibilityRole: "link", onPress: openBountiesNuxPromoSheetDefault, children };
      const Text = Text_Text.Text;
      return authStore2(Text, obj, arg1);
    }
  };
  items[2] = closure_12(Text, obj3);
  const obj5 = { pointerEvents: "none", style: tmp.emptyCardBorder };
  items[3] = closure_12(closure_7, obj5);
  return closure_13(closure_7, obj);
}
function BountiesCtaHeaderInner(bounties) {
  let footer;
  let intl;
  let isInView;
  let items4;
  let items5;
  let items7;
  let items8;
  let items9;
  let obj23;
  let obj4;
  let tmp11;
  bounties = bounties.bounties;
  ({ footer, isInView } = bounties);
  const containerRef = bounties.containerRef;
  const tmp = closure_15();
  let tmp7Result = null != footer;
  let obj = bounties(504);
  const items = [AdContentSeenStore];
  const items1 = [bounties];
  const stateFromStores = obj.useStateFromStores(items, () => bounties.some((id) => !closure_1_9.hasSeen(bounties(closure_1_2[18]).AdCreativeType.BOUNTY, id.id)), items1);
  const items2 = [bounties];
  const callback = react.useCallback(() => {
    const first = bounties[0];
    const obj = AnalyticsActions;
    const obj2 = { adContentId: unpackModuleId, adCreativeType: AdCreativeType.AdCreativeType.BOUNTY, questContent: QuestTypes.QuestContent.QUEST_HOME_ENTRYPOINT_MOBILE, questContentCTA: AnalyticsTypes.QuestContentCTA.START_BOUNTY, sourceQuestContent: QuestTypes.QuestContent.QUEST_HOME_ENTRYPOINT_MOBILE, questContentPosition: 0 };
    const result = obj.trackAdContentClicked(obj2);
    const obj3 = BountiesModalActionCreatorsDefault;
    const obj4 = { bountyId: first.id, sourceQuestContent: QuestTypes.QuestContent.VIDEO_MODAL_MOBILE, variant: BountiesModalTypes.BountiesModalVariant.VERTICAL_SCROLL };
    obj3.showModal(obj4);
  }, items2);
  let obj2 = { ref: containerRef, style: tmp.container, children: items8 };
  const items3 = [tmp.bannerClip, ];
  let tmp9Result2 = !tmp7Result;
  let headerRoundedBottom = tmp9Result2;
  if (!tmp7Result) {
    headerRoundedBottom = tmp.headerRoundedBottom;
  }
  let obj3 = { style: items3, children: closure_13(tmp11, obj4) };
  items3[1] = headerRoundedBottom;
  obj4 = { uri: _modDef17611, isInView, style: items4, children: items5 };
  items4 = [tmp.header, tmp7Result && tmp.headerWithFooter, ];
  let headerRoundedBottom2 = tmp9Result2;
  tmp11 = BountiesBannerBackgroundDefault;
  if (!tmp7Result) {
    headerRoundedBottom2 = tmp.headerRoundedBottom;
  }
  items4[2] = headerRoundedBottom2;
  let tmp9Result = stateFromStores;
  if (tmp9Result) {
    const obj6 = { variant: "body-xs/semibold", containerStyle: null, textStyle: null };
    ({ newPill: obj5.containerStyle, newPillText: obj5.textStyle } = tmp);
    tmp9Result = tmp9(tmp3(1189).NewTag, obj6);
  }
  items5 = [tmp9Result, ];
  const items6 = [tmp.headerTextBox, ];
  const obj7 = { style: items6, children: items7 };
  const tmp13 = tmp7Result && tmp.headerTextBoxWithFooter;
  items6[1] = tmp13;
  const obj8 = { variant: "body-lg/semibold", color: "text-strong", children: intl.string(bounties(1114).t["4nwvXG"]) };
  const Heading = tmp3(5925).Heading;
  intl = tmp3(1114).intl;
  items7 = [closure_12(Heading, obj8), closure_12(BountiesCtaDescription, {}), ];
  if (!tmp7Result) {
    const obj9 = { onPress: callback };
    tmp9Result2 = tmp9(StartEarningOrbsButton, obj9);
  }
  items7[2] = tmp9Result2;
  items5[1] = closure_13(closure_7, obj7);
  items8 = [closure_12(closure_7, obj3), ];
  if (tmp7Result) {
    const obj10 = { style: tmp.footerClip, children: items9 };
    const obj11 = { isInView };
    items9 = [closure_12(StarfieldBackground, obj11), footer, ];
    const obj12 = { style: tmp.footerCta, children: closure_12(StartEarningOrbsButton, obj23) };
    obj23 = { onPress: callback };
    items9[2] = closure_12(closure_7, obj12);
    tmp7Result = tmp7(tmp8, obj10);
  }
  items8[1] = tmp7Result;
  return closure_13(closure_7, obj2);
}
let closure_3 = ["bounties", "isEmptyOrCompleted"];
({ StyleSheet: metroRequire, View: metroImportDefault } = react_native);
({ BountyCarouselEmptyStateReason: c10, DEFAULT_PLACEHOLDER_ENTRYPOINT_BOUNTY_ID: unpackModuleId } = QuestConstants);
({ jsx: closure_12, jsxs: map1 } = Fragment);
const PX_16 = nativeDefault.space.PX_16;
const PX_20 = nativeDefault.space.PX_20;
const sum = 26 + nativeDefault.space.PX_8 + PX_16;
const minHeight = 472 - (sum + ButtonConstants.MEDIUM_BUTTON_HEIGHT + PX_20 + 170);
let closure_15 = createStyles.createStyles(() => {
  let obj4;
  let obj7;
  let rect;
  const obj = { container: { width: "100%", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderLeftWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, borderBottomLeftRadius: nativeDefault.radii.xxl, borderBottomRightRadius: nativeDefault.radii.xxl, overflow: "hidden" }, emptyCard: { marginTop: nativeDefault.space.PX_8, marginHorizontal: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_8, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderRadius: nativeDefault.radii.lg, overflow: "hidden" }, emptyCardBorder: obj4, emptyLearnMore: { textDecorationLine: "underline" }, bannerClip: { overflow: "hidden" }, footerClip: { overflow: "hidden", borderBottomLeftRadius: nativeDefault.radii.xxl, borderBottomRightRadius: nativeDefault.radii.xxl }, header: { width: "100%", minHeight: 296, justifyContent: "flex-end", overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH }, headerWithFooter: obj7, headerRoundedBottom: { borderBottomLeftRadius: nativeDefault.radii.xxl, borderBottomRightRadius: nativeDefault.radii.xxl }, newPill: rect, newPillText: { color: nativeDefault.colors.CONTROL_OVERLAY_PRIMARY_TEXT_DEFAULT }, headerTextBox: { paddingBottom: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_20, gap: nativeDefault.space.PX_8 }, headerTextBoxWithFooter: { paddingBottom: nativeDefault.space.PX_12 }, description: { marginBottom: 16 }, footerCta: { paddingTop: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_20, paddingHorizontal: nativeDefault.space.PX_20 } };
  ({ width: "100%", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderLeftWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, borderBottomLeftRadius: nativeDefault.radii.xxl, borderBottomRightRadius: nativeDefault.radii.xxl, overflow: "hidden" });
  obj4 = { borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, borderRadius: nativeDefault.radii.lg };
  ({ marginTop: nativeDefault.space.PX_8, marginHorizontal: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_8, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderRadius: nativeDefault.radii.lg, overflow: "hidden" });
  const merged = Object.assign(metroRequire.absoluteFillObject);
  ({ overflow: "hidden", borderBottomLeftRadius: nativeDefault.radii.xxl, borderBottomRightRadius: nativeDefault.radii.xxl });
  obj7 = { minHeight };
  ({ width: "100%", minHeight: 296, justifyContent: "flex-end", overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH });
  ({ borderBottomLeftRadius: nativeDefault.radii.xxl, borderBottomRightRadius: nativeDefault.radii.xxl });
  rect = { position: "absolute", top: nativeDefault.space.PX_20, left: nativeDefault.space.PX_20, zIndex: 1, backgroundColor: nativeDefault.colors.CONTROL_OVERLAY_PRIMARY_BACKGROUND_DEFAULT, borderRadius: nativeDefault.radii.round, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: 2 };
  ({ color: nativeDefault.colors.CONTROL_OVERLAY_PRIMARY_TEXT_DEFAULT });
  ({ paddingBottom: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_20, gap: nativeDefault.space.PX_8 });
  ({ paddingBottom: nativeDefault.space.PX_12 });
  ({ paddingTop: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_20, paddingHorizontal: nativeDefault.space.PX_20 });
  return obj;
});
const memoResult = react.memo(function BountiesCtaHeader(bounties) {
  let isInView;
  let tmp9Result;
  const tmp2 = isInView(bounties[27])();
  const containerRef = tmp2.containerRef;
  isInView = tmp2.isInView;
  bounties = bounties.bounties;
  const isEmptyOrCompleted = bounties.isEmptyOrCompleted;
  closure_3 = _objectWithoutProperties(bounties, closure_3);
  let tmp4 = null;
  if (undefined !== isEmptyOrCompleted && isEmptyOrCompleted) {
    let COMPLETED;
    if (0 === bounties.length) {
      COMPLETED = constants.EMPTY;
    } else {
      COMPLETED = constants.COMPLETED;
    }
    tmp4 = COMPLETED;
  }
  let obj = containerRef(tmp[28]);
  const bountyCarouselEmptyStateAnalytics = obj.useBountyCarouselEmptyStateAnalytics(tmp4);
  const obj2 = { theme: containerRef(bounties[30]).ThemeTypes.DARK, children: tmp9Result };
  const ThemeContextProvider = containerRef(tmp[29]).ThemeContextProvider;
  if (undefined !== isEmptyOrCompleted && isEmptyOrCompleted) {
    const obj3 = { containerRef, isInView };
    tmp9Result = tmp9(BountiesEmptyCard, obj3);
  } else {
    const obj4 = {
      adContentId,
      adCreativeType: containerRef(bounties[18]).AdCreativeType.BOUNTY,
      questContent: containerRef(bounties[20]).QuestContent.QUEST_HOME_ENTRYPOINT_MOBILE,
      questContentPosition: 0,
      overrideVisibility: isInView,
      sourceQuestContent: containerRef(bounties[20]).QuestContent.QUEST_HOME_ENTRYPOINT_MOBILE,
      children() {
          const obj = { bounties, containerRef, isInView };
          const merged = Object.assign(closure_3);
          return authStore2(BountiesCtaHeaderInner, obj);
        }
    };
    const QuestContentImpressionTrackerNative = tmp7(tmp[31]).QuestContentImpressionTrackerNative;
    tmp9Result = tmp9(QuestContentImpressionTrackerNative, obj4);
  }
  return closure_12(ThemeContextProvider, obj2);
});
let result = size.fileFinishedImporting("modules/quests/native/BountiesCtaHeader.tsx");

export default memoResult;
