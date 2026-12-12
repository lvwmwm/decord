// Module ID: 17266
// Function ID: 17267
// Name: QuestJoinServerSheet
// Dependencies: [19, 17, 21, 5244, 575, 17267, 9222, 6664, 17268, 17269, 17232, 6109, 7653, 9876, 9735, 17270, 9856, 1113, 1381, 5253, 9740, 9842, 6113, 14602, 17306, 5762, 8105, 7913, 17307, 8102, 5776, 9752, 17263, 5950, 13927, 2]
// Exports: default

// Module 17266 (QuestJoinServerSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl14 from "intl" /* 1113 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import LinkingDefault from "Linking" /* 5950 */;
import QuestTypes from "QuestTypes" /* 6109 */;
import AdCreativeType from "AdCreativeType" /* 6113 */;
import captureAdUserAction2 from "captureAdUserAction" /* 9740 */;
import AnalyticsTypes from "AnalyticsTypes" /* 9752 */;
import captureAdUserActionTypes from "captureAdUserActionTypes" /* 9842 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5244 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap;

let hasOwnProperty;
let metroImportDefault;
let metroRequire;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire, Fragment: metroImportDefault } = Fragment);
let closure_8 = createStyles.createStyles((arg0) => {
  let colors;
  const obj = { header: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_30, paddingTop: nativeDefault.space.PX_12, paddingBottom: nativeDefault.space.PX_20 }, title: { flex: 1, gap: nativeDefault.space.PX_4 }, menu: { alignSelf: "flex-start" }, surface: { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, rewardArt: { borderRadius: nativeDefault.radii.round }, ring: size, content: { paddingHorizontal: nativeDefault.space.PX_24 }, actions: { paddingTop: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_24, paddingBottom: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_8, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, notice: { paddingBottom: nativeDefault.space.PX_16 } };
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_30, paddingTop: nativeDefault.space.PX_12, paddingBottom: nativeDefault.space.PX_20 });
  ({ flex: 1, gap: nativeDefault.space.PX_4 });
  ({ backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  ({ borderRadius: nativeDefault.radii.round });
  size = { width: nativeDefault.space.PX_64 + nativeDefault.space.PX_8, height: nativeDefault.space.PX_64 + nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.round, borderWidth: 3, borderColor: arg0 ? colors.BORDER_FEEDBACK_POSITIVE : colors.BORDER_SUBTLE, alignItems: "center", justifyContent: "center" };
  colors = nativeDefault.colors;
  ({ paddingHorizontal: nativeDefault.space.PX_24 });
  ({ paddingTop: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_24, paddingBottom: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_8, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  ({ paddingBottom: nativeDefault.space.PX_16 });
  return obj;
});
let size = size_mod;
const result = size.fileFinishedImporting("modules/quests/native/QuestJoinServer/QuestJoinServerSheet.tsx");

export default function QuestJoinServerSheet(quest) {
  let IconButton;
  let InlineNotice;
  let MoreHorizontalIcon;
  let RefreshIcon;
  let _undefined;
  let _undefined2;
  let c2;
  let c9;
  let checkState;
  let complete;
  let fetchGuildProfile;
  let guildProfile;
  let intl10;
  let intl12;
  let intl13;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl9;
  let isClaiming;
  let items2;
  let items3;
  let obj17;
  let obj18;
  let obj23;
  let obj26;
  let obj9;
  let tmp23Result;
  let tmp24Result4;
  let tmp24Result5;
  let tmp24Result6;
  let tmp27;
  quest = quest.quest;
  const sourceQuestContent = quest.sourceQuestContent;
  dependencyMap = undefined;
  complete = undefined;
  fetchGuildProfile = undefined;
  let closure_7;
  let isQuestAccessSuspended;
  c9 = undefined;
  let closure_10;
  let c11;
  let notice;
  let tmp = quest;
  let tmp2 = dependencyMap;
  let obj = quest(17267);
  const questJoinServer = obj.useQuestJoinServer(quest);
  ({ checkState, checkStatus: c2, complete } = questJoinServer);
  let claimed = questJoinServer.claimed;
  const ACHIEVEMENT_IN_PLATFORM = quest.config.taskConfigV2.tasks.ACHIEVEMENT_IN_PLATFORM;
  let first;
  if (ACHIEVEMENT_IN_PLATFORM != null) {
    first = ACHIEVEMENT_IN_PLATFORM.entityIds[0];
  }
  const tmpResult = tmp(9222);
  const guildProfile1 = tmpResult.useGuildProfile(first);
  ({ guildProfile, fetchGuildProfile } = guildProfile1);
  let tmp6 = null;
  if (null != guildProfile) {
    const VISIBLE = tmp(6664).GuildProfileVisibilitySets.VISIBLE;
    tmp6 = null;
    if (VISIBLE.has(guildProfile.visibility)) {
      tmp6 = guildProfile;
    }
  }
  const QuestJoinServerBannerExperiment = tmp(17268).QuestJoinServerBannerExperiment;
  let tmp8 = complete;
  const showBanner = QuestJoinServerBannerExperiment.useConfig({ location: "quest_join_server_mobile_sheet" }).showBanner;
  const tmp7 = isQuestAccessSuspended;
  if (!complete) {
    tmp8 = claimed;
  }
  const tmp7Result = tmp7(tmp8);
  const tmpResult8 = tmp(17269);
  const questCreative = tmpResult8.useQuestCreative(quest);
  const tmpResult9 = tmp(17232);
  let obj2 = { surfaceId: tmp(6109).QuestContent.QUEST_BOTTOM_SHEET, sourceQuestContent };
  const actionSheetPressHandler = tmpResult9.useActionSheetPressHandler(questCreative, "stack", obj2);
  const tmpResult10 = tmp(7653);
  const bottomSheetWidth = tmpResult10.useBottomSheetWidth();
  const tmpResult11 = tmp(9876);
  closure_7 = tmpResult11.useGetQuestImpressionId();
  const tmpResult12 = tmp(9735);
  isQuestAccessSuspended = tmpResult12.useIsQuestAccessSuspended();
  const tmpResult13 = tmp(17270);
  const questRewardClaimHandler = tmpResult13.useQuestRewardClaimHandler({ quest, sourceQuestContent });
  ({ claim: c9, isClaiming } = questRewardClaimHandler);
  const items = [fetchGuildProfile];
  const isLoading = questRewardClaimHandler.isLoading;
  const effect = complete.useEffect(() => {
    fetchGuildProfile();
  }, items);
  let tmp16 = "checking" === checkState;
  closure_10 = tmp16;
  const tmpResult14 = tmp(9856);
  const hasQuestRewardCodeResult = tmpResult14.hasQuestRewardCode(quest.config);
  c11 = hasQuestRewardCodeResult;
  let intl = tmp(1113).intl;
  const string = intl.string;
  const t = tmp(1113).t;
  const obj10 = complete;
  if (claimed) {
    obj9 = { subtitle: string(t.B2FrZ9), notice: null };
    const obj3 = { subtitle: string(t.B2FrZ9), notice: null };
  } else if (complete) {
    obj9 = { subtitle: string(t["ij5E/5"]), notice: null };
    const obj4 = { subtitle: string(t["ij5E/5"]), notice: null };
  } else {
    let stringResult = string(t.CLq3uY);
    if (null != tmp6) {
      let intl2 = tmp(1113).intl;
      const obj5 = { serverName: tmp6.name };
      stringResult = intl2.formatToPlainString(tmp(1113).t.vKzde0, obj5);
    }
    let str = "failed";
    if ("failed" === checkState) {
      const obj6 = { subtitle: intl5.string(tmp(1113).t.pfadrC), notice: intl6.string(tmp(1113).t.PNVeh1) };
      intl5 = tmp(1113).intl;
      intl6 = tmp(1113).intl;
      obj9 = obj6;
    } else if ("rateLimited" === checkState) {
      const obj7 = { subtitle: stringResult, notice: intl4.string(tmp(1113).t.pIsD81) };
      intl4 = tmp(1113).intl;
      obj9 = obj7;
    } else if ("notJoined" === checkState) {
      const obj8 = { subtitle: stringResult, notice: intl3.string(tmp(1113).t["GP4/M7"]) };
      intl3 = tmp(1113).intl;
      obj9 = obj8;
    } else {
      obj9 = { subtitle: stringResult, notice: null };
    }
  }
  notice = obj9.notice;
  const subtitle = obj9.subtitle;
  const intl7 = tmp(1113).intl;
  let stringResult1 = intl7.string(tmp(1113).t.cfY4PE);
  if (claimed) {
    const intl8 = tmp(1113).intl;
    const string2 = intl8.string;
    const t2 = tmp(1113).t;
    stringResult1 = string2(hasQuestRewardCodeResult ? t2["0yhcg1"] : t2.B2FrZ9);
  }
  const items1 = [tmp16, notice, complete];
  const effect1 = obj10.useEffect(() => {
    let str = "polite";
    const obj = PlatformUtils;
    if (obj.isAndroid()) {
      str = "assertive";
    }
    const tmp3 = closure_10;
    if (tmp3) {
      const AccessibilityAnnouncer3 = tmp(5253).AccessibilityAnnouncer;
      const announce2 = AccessibilityAnnouncer3.announce;
      const intl2 = tmp(1113).intl;
      announce2(intl2.string(intl14.t.jZljlZ), str);
    } else if (null != notice) {
      const AccessibilityAnnouncer2 = tmp(5253).AccessibilityAnnouncer;
      AccessibilityAnnouncer2.announce(tmp4, str);
    } else {
      const tmp6 = complete;
      if (tmp6) {
        const AccessibilityAnnouncer = tmp(5253).AccessibilityAnnouncer;
        const announce = AccessibilityAnnouncer.announce;
        const intl = tmp(1113).intl;
        announce(intl.string(intl14.t.IlqtL9), str);
      }
    }
  }, items1);
  const obj11 = { startExpanded: true, backgroundStyles: tmp7Result.surface, dismissAccessibilityLabel: intl9.string(tmp(1113).t.vYpV58), children: null };
  const BottomSheet = tmp(7653).BottomSheet;
  intl9 = tmp(1113).intl;
  const obj12 = { style: tmp7Result.header, children: items2 };
  const obj13 = { style: tmp7Result.ring, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: ACHIEVEMENT_IN_PLATFORM(sourceQuestContent(14602), size) };
  size = { quest, height: 56, width: 56, style: tmp7Result.rewardArt, withAnimation: false };
  items2 = [ACHIEVEMENT_IN_PLATFORM(claimed, obj13), , ];
  const obj14 = { style: tmp7Result.title, children: items3 };
  items3 = [, ];
  const obj15 = { quest, width: bottomSheetWidth - 60 - 72 - 24 - 32 };
  items3[0] = ACHIEVEMENT_IN_PLATFORM(sourceQuestContent(17306), obj15);
  items3[1] = ACHIEVEMENT_IN_PLATFORM(tmp(5762).Text, { variant: "body-sm/normal", color: "text-muted", children: subtitle });
  items2[1] = fetchGuildProfile(claimed, obj14);
  const obj16 = { style: tmp7Result.menu, children: ACHIEVEMENT_IN_PLATFORM(IconButton, obj17) };
  obj17 = { size: "sm", variant: "tertiary", accessibilityLabel: intl10.string(tmp(1113).t["UKOtz+"]), icon: ACHIEVEMENT_IN_PLATFORM(MoreHorizontalIcon, obj18), onPress: actionSheetPressHandler };
  IconButton = tmp(8105).IconButton;
  intl10 = tmp(1113).intl;
  obj18 = { size: "xs", color: sourceQuestContent(575).colors.INTERACTIVE_TEXT_DEFAULT };
  MoreHorizontalIcon = tmp(7913).MoreHorizontalIcon;
  items2[2] = ACHIEVEMENT_IN_PLATFORM(claimed, obj16);
  const items4 = [fetchGuildProfile(claimed, obj12), , ];
  const obj19 = { style: tmp7Result.content, children: tmp23Result };
  tmp23Result = null != tmp6;
  if (tmp23Result) {
    const obj20 = { profile: tmp6, joined: tmp27, showBanner };
    tmp27 = complete;
    const tmp24Result = sourceQuestContent(17307);
    if (!complete) {
      tmp27 = claimed;
    }
    tmp23Result = tmp23(tmp24Result, obj20);
  }
  items4[1] = ACHIEVEMENT_IN_PLATFORM(claimed, obj19);
  const obj21 = { style: tmp7Result.actions, children: null };
  let tmp23Result2 = null != notice;
  if (tmp23Result2) {
    let stringResult2;
    const obj22 = { style: tmp7Result.notice, children: ACHIEVEMENT_IN_PLATFORM(InlineNotice, obj23) };
    InlineNotice = tmp(8102).InlineNotice;
    if ("notJoined" === checkState) {
      const intl11 = tmp(1113).intl;
      stringResult2 = intl11.string(tmp(1113).t.I1oAQ8);
    }
    obj23 = { role: "none", type: "info", title: stringResult2, message: notice };
    tmp23Result2 = tmp23(tmp22, obj22);
  }
  const items5 = [tmp23Result2, ];
  if (!claimed) {
    let tmp23Result3;
    if (!complete) {
      const obj24 = {
        size: "lg",
        grow: true,
        text: intl12.string(tmp(1113).t.bnuYkB),
        disabled: null == ACHIEVEMENT_IN_PLATFORM || isQuestAccessSuspended,
        onPressDisabled: tmp24Result4,
        onPress() {
              let tmp2 = null == ACHIEVEMENT_IN_PLATFORM;
              const tmp = ACHIEVEMENT_IN_PLATFORM;
              if (!tmp2) {
                tmp2 = isQuestAccessSuspended;
              }
              if (!tmp2) {
                const JOIN_SERVER = AnalyticsTypes.QuestContentCTA.JOIN_SERVER;
                const obj = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL, adCreativeType: AdCreativeType.AdCreativeType.QUEST, adCreativeId: quest.id, questContentCTA: JOIN_SERVER, surfaceId: QuestTypes.QuestContent.QUEST_BOTTOM_SHEET, sourceQuestContent, impressionId: closure_7() };
                const captureAdUserAction = captureAdUserAction2.captureAdUserAction;
                captureAdUserAction2;
                captureAdUserAction(obj);
                const obj2 = LinkingDefault;
                obj2.openURL(tmp.deepLink);
              }
            }
      };
      const Button = tmp(5776).Button;
      intl12 = tmp(1113).intl;
      tmp24Result4 = undefined;
      const tmp30 = closure_7;
      if (isQuestAccessSuspended) {
        tmp24Result4 = tmp24(17263);
      }
      const items6 = [ACHIEVEMENT_IN_PLATFORM(Button, obj24), ];
      const obj25 = {
        size: "lg",
        grow: true,
        variant: "secondary",
        text: intl13.string(tmp(1113).t.NO0i5i),
        icon: ACHIEVEMENT_IN_PLATFORM(RefreshIcon, obj26),
        loading: tmp16,
        disabled: tmp16,
        onPressDisabled: tmp24Result5,
        onPress() {
              const tmp = closure_10 || isQuestAccessSuspended;
              if (!tmp) {
                const DEFIBRILLATOR_IN_PLATFORM_STATUS = AnalyticsTypes.QuestContentCTA.DEFIBRILLATOR_IN_PLATFORM_STATUS;
                const obj = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL, adCreativeType: AdCreativeType.AdCreativeType.QUEST, adCreativeId: quest.id, questContentCTA: DEFIBRILLATOR_IN_PLATFORM_STATUS, surfaceId: QuestTypes.QuestContent.QUEST_BOTTOM_SHEET, sourceQuestContent, impressionId: closure_7() };
                const captureAdUserAction = captureAdUserAction2.captureAdUserAction;
                captureAdUserAction2;
                captureAdUserAction(obj);
                _undefined();
              }
            }
      };
      const Button2 = tmp(5776).Button;
      intl13 = tmp(1113).intl;
      obj26 = { color: sourceQuestContent(575).colors.CONTROL_SECONDARY_TEXT_DEFAULT };
      RefreshIcon = tmp(13927).RefreshIcon;
      if (!tmp16) {
        tmp16 = isQuestAccessSuspended;
      }
      tmp24Result5 = undefined;
      if (isQuestAccessSuspended) {
        tmp24Result5 = tmp24(17263);
      }
      const obj27 = { children: items6 };
      items6[1] = ACHIEVEMENT_IN_PLATFORM(Button2, obj25);
      tmp23Result3 = tmp21(tmp30, obj27);
    }
    items5[1] = tmp23Result3;
    obj21.children = items5;
    items4[2] = fetchGuildProfile(claimed, obj21);
    obj11.children = items4;
    return fetchGuildProfile(BottomSheet, obj11);
  }
  const obj28 = {
    size: "lg",
    grow: true,
    text: stringResult1,
    disabled: claimed,
    loading: isClaiming,
    onPress() {
      let tmp = isQuestAccessSuspended;
      if (!tmp) {
        tmp = claimed && !c11;
        const tmp2 = claimed && !c11;
      }
      if (!tmp) {
        const CLAIM_REWARD = AnalyticsTypes.QuestContentCTA.CLAIM_REWARD;
        const obj = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL, adCreativeType: AdCreativeType.AdCreativeType.QUEST, adCreativeId: quest.id, questContentCTA: CLAIM_REWARD, surfaceId: QuestTypes.QuestContent.QUEST_BOTTOM_SHEET, sourceQuestContent, impressionId: closure_7() };
        const captureAdUserAction = captureAdUserAction2.captureAdUserAction;
        captureAdUserAction2;
        captureAdUserAction(obj);
        _undefined2();
      }
    },
    onPressDisabled: tmp24Result6
  };
  const Button3 = tmp(5776).Button;
  if (claimed) {
    claimed = !hasQuestRewardCodeResult;
  }
  if (!claimed) {
    claimed = isQuestAccessSuspended;
  }
  if (!isClaiming) {
    isClaiming = isLoading;
  }
  tmp24Result6 = undefined;
  if (isQuestAccessSuspended) {
    tmp24Result6 = tmp24(17263);
  }
  tmp23Result3 = tmp23(Button3, obj28);
};
