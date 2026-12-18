// Module ID: 17517
// Function ID: 17518
// Name: QuestJoinServerSheet
// Dependencies: [19, 17, 21, 5327, 575, 17518, 9327, 17519, 17483, 6204, 8827, 7748, 9981, 9840, 17520, 9961, 1114, 1382, 5336, 9845, 9947, 6208, 7753, 17529, 17556, 5855, 8201, 8015, 17557, 6068, 5869, 9857, 17514, 6043, 12621, 2]
// Exports: default

// Module 17517 (QuestJoinServerSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl14 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import LinkingDefault from "Linking" /* 6043 */;
import QuestTypes from "QuestTypes" /* 6204 */;
import AdCreativeType from "AdCreativeType" /* 6208 */;
import captureAdUserAction2 from "captureAdUserAction" /* 9845 */;
import AnalyticsTypes from "AnalyticsTypes" /* 9857 */;
import captureAdUserActionTypes from "captureAdUserActionTypes" /* 9947 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5327 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap;

let hasOwnProperty;
let metroImportDefault;
let metroRequire;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire, Fragment: metroImportDefault } = Fragment);
let closure_8 = createStyles.createStyles(() => {
  const obj = { header: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_24, paddingTop: nativeDefault.space.PX_12, paddingBottom: nativeDefault.space.PX_20 }, title: { flex: 1 }, menu: { alignSelf: "flex-start" }, surface: { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH }, content: { paddingHorizontal: nativeDefault.space.PX_24 }, actions: { paddingTop: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_24, alignItems: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH }, actionsWithNotice: { paddingTop: nativeDefault.space.PX_16 }, buttons: { width: "100%", maxWidth: 375, gap: nativeDefault.space.PX_8 }, notice: { marginTop: nativeDefault.space.PX_24, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, paddingTop: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_12 }, noticeContent: { flexDirection: "row", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_24 }, noticeIcon: size, noticeCopy: { flex: 1, gap: nativeDefault.space.PX_4 } };
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_24, paddingTop: nativeDefault.space.PX_12, paddingBottom: nativeDefault.space.PX_20 });
  ({ backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH });
  ({ paddingHorizontal: nativeDefault.space.PX_24 });
  ({ paddingTop: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_24, alignItems: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH });
  ({ paddingTop: nativeDefault.space.PX_16 });
  ({ width: "100%", maxWidth: 375, gap: nativeDefault.space.PX_8 });
  ({ marginTop: nativeDefault.space.PX_24, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, paddingTop: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_12 });
  ({ flexDirection: "row", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_24 });
  size = { width: nativeDefault.space.PX_20, height: nativeDefault.space.PX_20 };
  ({ flex: 1, gap: nativeDefault.space.PX_4 });
  return obj;
});
let size = size_mod;
const result = size.fileFinishedImporting("modules/quests/native/QuestJoinServer/QuestJoinServerSheet.tsx");

export default function QuestJoinServerSheet(quest) {
  let CircleInformationIcon;
  let IconButton;
  let MoreHorizontalIcon;
  let RefreshIcon;
  let _undefined;
  let _undefined2;
  let bottomSheetClose;
  let bottomSheetRef;
  let c2;
  let c9;
  let checkState;
  let complete;
  let fetchGuildProfile;
  let guildProfile;
  let intl10;
  let intl11;
  let intl12;
  let intl13;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl9;
  let isClaiming;
  let isLoading;
  let items3;
  let items4;
  let items5;
  let items6;
  let obj17;
  let obj18;
  let obj22;
  let obj24;
  let obj32;
  let obj9;
  let tmp20Result;
  let tmp22Result4;
  let tmp22Result5;
  let tmp22Result6;
  let tmp25;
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
  let obj = quest(17518);
  const questJoinServer = obj.useQuestJoinServer(quest);
  ({ checkState, checkStatus: c2, complete } = questJoinServer);
  let claimed = questJoinServer.claimed;
  const ACHIEVEMENT_IN_PLATFORM = quest.config.taskConfigV2.tasks.ACHIEVEMENT_IN_PLATFORM;
  let first;
  if (ACHIEVEMENT_IN_PLATFORM != null) {
    first = ACHIEVEMENT_IN_PLATFORM.entityIds[0];
  }
  const tmpResult = tmp(9327);
  const guildProfile1 = tmpResult.useGuildProfile(first);
  ({ guildProfile, fetchGuildProfile } = guildProfile1);
  let tmp6 = isQuestAccessSuspended();
  const tmpResult10 = tmp(17519);
  const questCreative = tmpResult10.useQuestCreative(quest);
  const tmpResult11 = tmp(17483);
  let obj2 = { surfaceId: tmp(6204).QuestContent.QUEST_BOTTOM_SHEET, sourceQuestContent };
  const actionSheetPressHandler = tmpResult11.useActionSheetPressHandler(questCreative, "stack", obj2);
  const tmpResult12 = tmp(8827);
  const bottomSheetRef1 = tmpResult12.useBottomSheetRef();
  ({ bottomSheetRef, bottomSheetClose } = bottomSheetRef1);
  const tmpResult13 = tmp(7748);
  const bottomSheetWidth = tmpResult13.useBottomSheetWidth();
  const tmpResult14 = tmp(9981);
  closure_7 = tmpResult14.useGetQuestImpressionId();
  const tmpResult15 = tmp(9840);
  isQuestAccessSuspended = tmpResult15.useIsQuestAccessSuspended();
  const tmpResult16 = tmp(17520);
  ({ claim: c9, isClaiming, isLoading } = tmpResult16.useQuestRewardClaimHandler({ quest, sourceQuestContent }));
  tmpResult16.useQuestRewardClaimHandler({ quest, sourceQuestContent });
  const items = [fetchGuildProfile];
  const tmpResult17 = tmp(9840);
  const completedRatio = tmpResult17.useQuestCompletionDetails(quest).completedRatio;
  const effect = complete.useEffect(() => {
    fetchGuildProfile();
  }, items);
  let tmp14 = "checking" === checkState;
  closure_10 = tmp14;
  const tmpResult18 = tmp(9961);
  const hasQuestRewardCodeResult = tmpResult18.hasQuestRewardCode(quest.config);
  c11 = hasQuestRewardCodeResult;
  let intl = tmp(1114).intl;
  const string = intl.string;
  const t = tmp(1114).t;
  const obj12 = complete;
  if (claimed) {
    obj9 = { subtitle: string(t.B2FrZ9), notice: null };
    const obj3 = { subtitle: string(t.B2FrZ9), notice: null };
  } else if (complete) {
    obj9 = { subtitle: string(t["ij5E/5"]), notice: null };
    const obj4 = { subtitle: string(t["ij5E/5"]), notice: null };
  } else {
    let stringResult = string(t.CLq3uY);
    if (null != guildProfile) {
      let intl2 = tmp(1114).intl;
      const obj5 = { serverName: guildProfile.name };
      stringResult = intl2.formatToPlainString(tmp(1114).t.vKzde0, obj5);
    }
    let str = "failed";
    if ("failed" === checkState) {
      const obj6 = { subtitle: intl5.string(tmp(1114).t.pfadrC), notice: intl6.string(tmp(1114).t.PNVeh1) };
      intl5 = tmp(1114).intl;
      intl6 = tmp(1114).intl;
      obj9 = obj6;
    } else if ("rateLimited" === checkState) {
      const obj7 = { subtitle: stringResult, notice: intl4.string(tmp(1114).t.pIsD81) };
      intl4 = tmp(1114).intl;
      obj9 = obj7;
    } else if ("notJoined" === checkState) {
      const obj8 = { subtitle: stringResult, notice: intl3.string(tmp(1114).t["GP4/M7"]) };
      intl3 = tmp(1114).intl;
      obj9 = obj8;
    } else {
      obj9 = { subtitle: stringResult, notice: null };
    }
  }
  notice = obj9.notice;
  const subtitle = obj9.subtitle;
  const intl7 = tmp(1114).intl;
  let stringResult1 = intl7.string(tmp(1114).t.cfY4PE);
  if (claimed) {
    const intl8 = tmp(1114).intl;
    const string2 = intl8.string;
    const t2 = tmp(1114).t;
    stringResult1 = string2(hasQuestRewardCodeResult ? t2["0yhcg1"] : t2.B2FrZ9);
  }
  const items1 = [tmp14, notice, complete];
  const effect1 = obj12.useEffect(() => {
    let str = "polite";
    const obj = PlatformUtils;
    if (obj.isAndroid()) {
      str = "assertive";
    }
    const tmp3 = closure_10;
    if (tmp3) {
      const AccessibilityAnnouncer3 = tmp(5336).AccessibilityAnnouncer;
      const announce2 = AccessibilityAnnouncer3.announce;
      const intl2 = tmp(1114).intl;
      announce2(intl2.string(intl14.t.jZljlZ), str);
    } else if (null != notice) {
      const AccessibilityAnnouncer2 = tmp(5336).AccessibilityAnnouncer;
      AccessibilityAnnouncer2.announce(tmp4, str);
    } else {
      const tmp6 = complete;
      if (tmp6) {
        const AccessibilityAnnouncer = tmp(5336).AccessibilityAnnouncer;
        const announce = AccessibilityAnnouncer.announce;
        const intl = tmp(1114).intl;
        announce(intl.string(intl14.t.IlqtL9), str);
      }
    }
  }, items1);
  const obj10 = { ref: bottomSheetRef, handleDisabled: true, startExpanded: true, backgroundStyles: tmp6.surface, children: null };
  const BottomSheet = tmp(7748).BottomSheet;
  const obj11 = { accessibilityLabel: intl9.string(tmp(1114).t.vYpV58), onPress: bottomSheetClose };
  const ActionSheetHeaderBar = tmp(7753).ActionSheetHeaderBar;
  intl9 = tmp(1114).intl;
  const items2 = [ACHIEVEMENT_IN_PLATFORM(ActionSheetHeaderBar, obj11), , , , ];
  const obj13 = { style: tmp6.header, children: items3 };
  items3 = [ACHIEVEMENT_IN_PLATFORM(sourceQuestContent(17529), { quest, size: "md", progress: completedRatio, withAnimation: false, customRingWidth: 4 }), , ];
  const obj14 = { style: tmp6.title, children: items4 };
  items4 = [, ];
  const obj15 = { quest, width: bottomSheetWidth - 48 - 72 - 24 - 32 };
  items4[0] = ACHIEVEMENT_IN_PLATFORM(sourceQuestContent(17556), obj15);
  items4[1] = ACHIEVEMENT_IN_PLATFORM(tmp(5855).Text, { variant: "body-sm/normal", color: "text-subtle", children: subtitle });
  items3[1] = fetchGuildProfile(claimed, obj14);
  const obj16 = { style: tmp6.menu, children: ACHIEVEMENT_IN_PLATFORM(IconButton, obj17) };
  obj17 = { size: "sm", variant: "tertiary", accessibilityLabel: intl10.string(tmp(1114).t["UKOtz+"]), icon: ACHIEVEMENT_IN_PLATFORM(MoreHorizontalIcon, obj18), onPress: actionSheetPressHandler };
  IconButton = tmp(8201).IconButton;
  intl10 = tmp(1114).intl;
  obj18 = { size: "xs", color: sourceQuestContent(575).colors.INTERACTIVE_TEXT_DEFAULT };
  MoreHorizontalIcon = tmp(8015).MoreHorizontalIcon;
  items3[2] = ACHIEVEMENT_IN_PLATFORM(claimed, obj16);
  items2[1] = fetchGuildProfile(claimed, obj13);
  const obj19 = { style: tmp6.content, children: tmp20Result };
  tmp20Result = null != guildProfile;
  if (tmp20Result) {
    const obj20 = { profile: guildProfile, joined: tmp25 };
    tmp25 = complete;
    const tmp22Result = sourceQuestContent(17557);
    if (!complete) {
      tmp25 = claimed;
    }
    tmp20Result = tmp20(tmp22Result, obj20);
  }
  items2[2] = ACHIEVEMENT_IN_PLATFORM(claimed, obj19);
  let tmp20Result4 = null != notice;
  if (tmp20Result4) {
    const obj21 = { style: tmp6.notice, children: fetchGuildProfile(claimed, obj22) };
    obj22 = { style: tmp6.noticeContent, children: items5 };
    const obj23 = { accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: ACHIEVEMENT_IN_PLATFORM(CircleInformationIcon, obj24) };
    obj24 = { size: "custom", style: tmp6.noticeIcon, color: sourceQuestContent(575).colors.ICON_FEEDBACK_INFO, accessible: false };
    CircleInformationIcon = tmp(6068).CircleInformationIcon;
    items5 = [ACHIEVEMENT_IN_PLATFORM(claimed, obj23), ];
    let tmp20Result3 = "notJoined" === checkState;
    const obj25 = { style: tmp6.noticeCopy, children: items6 };
    if (tmp20Result3) {
      const obj26 = { variant: "body-md/medium", color: "text-strong", children: intl11.string(tmp(1114).t.I1oAQ8) };
      const Text = tmp(5855).Text;
      intl11 = tmp(1114).intl;
      tmp20Result3 = tmp20(Text, obj26);
    }
    items6 = [tmp20Result3, ];
    const obj27 = { variant: "body-sm/normal", color: "text-subtle", children: notice };
    items6[1] = ACHIEVEMENT_IN_PLATFORM(tmp(5855).Text, obj27);
    items5[1] = fetchGuildProfile(claimed, obj25);
    tmp20Result4 = tmp20(tmp21, obj21);
  }
  items2[3] = tmp20Result4;
  const items7 = [tmp6.actions, ];
  const obj28 = { style: items7, children: null };
  const tmp28 = null != notice && tmp6.actionsWithNotice;
  items7[1] = tmp28;
  const obj29 = { style: tmp6.buttons, children: null };
  if (!claimed) {
    let tmp20Result5;
    if (!complete) {
      const obj30 = {
        size: "lg",
        grow: true,
        text: intl12.string(tmp(1114).t.bnuYkB),
        disabled: null == ACHIEVEMENT_IN_PLATFORM || isQuestAccessSuspended,
        onPressDisabled: tmp22Result4,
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
      const Button = tmp(5869).Button;
      intl12 = tmp(1114).intl;
      tmp22Result4 = undefined;
      const tmp29 = closure_7;
      if (isQuestAccessSuspended) {
        tmp22Result4 = tmp22(17514);
      }
      const items8 = [ACHIEVEMENT_IN_PLATFORM(Button, obj30), ];
      const obj31 = {
        size: "lg",
        grow: true,
        variant: "secondary",
        text: intl13.string(tmp(1114).t.NO0i5i),
        icon: ACHIEVEMENT_IN_PLATFORM(RefreshIcon, obj32),
        loading: tmp14,
        disabled: tmp14,
        onPressDisabled: tmp22Result5,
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
      const Button2 = tmp(5869).Button;
      intl13 = tmp(1114).intl;
      obj32 = { color: sourceQuestContent(575).colors.CONTROL_SECONDARY_TEXT_DEFAULT };
      RefreshIcon = tmp(12621).RefreshIcon;
      if (!tmp14) {
        tmp14 = isQuestAccessSuspended;
      }
      tmp22Result5 = undefined;
      if (isQuestAccessSuspended) {
        tmp22Result5 = tmp22(17514);
      }
      const obj33 = { children: items8 };
      items8[1] = ACHIEVEMENT_IN_PLATFORM(Button2, obj31);
      tmp20Result5 = tmp19(tmp29, obj33);
    }
    obj29.children = tmp20Result5;
    obj28.children = ACHIEVEMENT_IN_PLATFORM(claimed, obj29);
    items2[4] = ACHIEVEMENT_IN_PLATFORM(claimed, obj28);
    obj10.children = items2;
    return fetchGuildProfile(BottomSheet, obj10);
  }
  const obj34 = {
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
    onPressDisabled: tmp22Result6
  };
  const Button3 = tmp(5869).Button;
  if (claimed) {
    claimed = !hasQuestRewardCodeResult;
  }
  if (!claimed) {
    claimed = isQuestAccessSuspended;
  }
  if (!isClaiming) {
    isClaiming = isLoading;
  }
  tmp22Result6 = undefined;
  if (isQuestAccessSuspended) {
    tmp22Result6 = tmp22(17514);
  }
  tmp20Result5 = tmp20(Button3, obj34);
};
