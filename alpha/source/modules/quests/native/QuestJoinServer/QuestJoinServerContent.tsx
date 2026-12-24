// Module ID: 17711
// Function ID: 17712
// Name: QuestJoinServerContent
// Dependencies: [19, 17, 21, 5398, 575, 6274, 17712, 9418, 17713, 17676, 10072, 9931, 17714, 10052, 1114, 1383, 5407, 17707, 9936, 10038, 6278, 17723, 17750, 5925, 8275, 8089, 17751, 6138, 5939, 9948, 6113, 12848, 5918, 2]
// Exports: default

// Module 17711 (QuestJoinServerContent)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl13 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import LinkingDefault from "Linking" /* 6113 */;
import QuestTypes from "QuestTypes" /* 6274 */;
import AdCreativeType from "AdCreativeType" /* 6278 */;
import captureAdUserAction2 from "captureAdUserAction" /* 9936 */;
import AnalyticsTypes from "AnalyticsTypes" /* 9948 */;
import captureAdUserActionTypes from "captureAdUserActionTypes" /* 10038 */;
import openQuestAccessSuspendedBottomSheet from "openQuestAccessSuspendedBottomSheet" /* 17707 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let hasOwnProperty;
let metroImportDefault;
let metroRequire;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire, Fragment: metroImportDefault } = Fragment);
let closure_8 = createStyles.createStyles(() => {
  const obj = { header: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_24, paddingTop: nativeDefault.space.PX_12, paddingBottom: nativeDefault.space.PX_20 }, title: { flex: 1 }, menu: { alignSelf: "flex-start" }, content: { paddingHorizontal: nativeDefault.space.PX_24 }, actions: { paddingTop: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_24, alignItems: "center" }, actionsWithNotice: { paddingTop: nativeDefault.space.PX_16 }, buttons: { width: "100%", maxWidth: 375, gap: nativeDefault.space.PX_8 }, notice: { marginTop: nativeDefault.space.PX_24, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, paddingTop: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_12 }, noticeContent: { flexDirection: "row", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_24 }, noticeIcon: size, noticeCopy: { flex: 1, gap: nativeDefault.space.PX_4 } };
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_24, paddingTop: nativeDefault.space.PX_12, paddingBottom: nativeDefault.space.PX_20 });
  ({ paddingHorizontal: nativeDefault.space.PX_24 });
  ({ paddingTop: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_24, alignItems: "center" });
  ({ paddingTop: nativeDefault.space.PX_16 });
  ({ width: "100%", maxWidth: 375, gap: nativeDefault.space.PX_8 });
  ({ marginTop: nativeDefault.space.PX_24, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, paddingTop: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_12 });
  ({ flexDirection: "row", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_24 });
  size = { width: nativeDefault.space.PX_20, height: nativeDefault.space.PX_20 };
  ({ flex: 1, gap: nativeDefault.space.PX_4 });
  return obj;
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/quests/native/QuestJoinServer/QuestJoinServerContent.tsx");

export default function QuestJoinServerContent(quest) {
  let CircleInformationIcon;
  let IconButton;
  let MoreHorizontalIcon;
  let _undefined;
  let _undefined2;
  let c12;
  let c4;
  let checkState;
  let complete;
  let fetchGuildProfile;
  let fn;
  let guildProfile;
  let intl10;
  let intl11;
  let intl12;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl9;
  let isClaiming;
  let isLoading;
  let items2;
  let items3;
  let items5;
  let items6;
  let menuButtonRef;
  let obj14;
  let obj15;
  let obj19;
  let obj21;
  let obj9;
  let onPress;
  let str3;
  let tmp23Result;
  let tmp27;
  let tmp31;
  let tmp33;
  quest = quest.quest;
  const sourceQuestContent = quest.sourceQuestContent;
  let QUEST_BOTTOM_SHEET = quest.questContent;
  if (QUEST_BOTTOM_SHEET === undefined) {
    let tmp = quest;
    let tmp2 = QUEST_BOTTOM_SHEET;
    QUEST_BOTTOM_SHEET = quest(QUEST_BOTTOM_SHEET[5]).QuestContent.QUEST_BOTTOM_SHEET;
  }
  const onNavigateAway = quest.onNavigateAway;
  c4 = undefined;
  complete = undefined;
  fetchGuildProfile = undefined;
  let ref;
  let closure_10;
  let isQuestAccessSuspended;
  c12 = undefined;
  let closure_13;
  let c14;
  let notice;
  let tmp4 = QUEST_BOTTOM_SHEET;
  const width = quest.width;
  let obj = quest(QUEST_BOTTOM_SHEET[6]);
  const questJoinServer = obj.useQuestJoinServer(quest);
  ({ checkState, checkStatus: c4, complete } = questJoinServer);
  let claimed = questJoinServer.claimed;
  const ACHIEVEMENT_IN_PLATFORM = quest.config.taskConfigV2.tasks.ACHIEVEMENT_IN_PLATFORM;
  let first;
  if (ACHIEVEMENT_IN_PLATFORM != null) {
    first = ACHIEVEMENT_IN_PLATFORM.entityIds[0];
  }
  const tmp3Result = quest(tmp4[7]);
  const guildProfile1 = tmp3Result.useGuildProfile(first);
  ({ guildProfile, fetchGuildProfile } = guildProfile1);
  const tmp8 = fetchGuildProfile();
  const tmp3Result8 = quest(tmp4[8]);
  const questCreative = tmp3Result8.useQuestCreative(quest);
  ref = onNavigateAway.useRef(null);
  const tmp3Result9 = quest(tmp4[9]);
  ({ onPress, menuButtonRef } = tmp3Result9.useActionSheetPressHandlerWithFocus(questCreative, "stack", { surfaceId: QUEST_BOTTOM_SHEET, sourceQuestContent, onNavigateAway }));
  tmp3Result9.useActionSheetPressHandlerWithFocus(questCreative, "stack", { surfaceId: QUEST_BOTTOM_SHEET, sourceQuestContent, onNavigateAway });
  const tmp3Result10 = quest(tmp4[10]);
  closure_10 = tmp3Result10.useGetQuestImpressionId();
  const tmp3Result11 = quest(tmp4[11]);
  isQuestAccessSuspended = tmp3Result11.useIsQuestAccessSuspended();
  const tmp3Result12 = quest(tmp4[12]);
  ({ claim: c12, isClaiming, isLoading } = tmp3Result12.useQuestRewardClaimHandler({ quest, sourceQuestContent }));
  tmp3Result12.useQuestRewardClaimHandler({ quest, sourceQuestContent });
  const items = [fetchGuildProfile];
  const tmp3Result13 = quest(tmp4[11]);
  const completedRatio = tmp3Result13.useQuestCompletionDetails(quest).completedRatio;
  const effect = onNavigateAway.useEffect(() => {
    fetchGuildProfile();
  }, items);
  let tmp15 = "checking" === checkState;
  closure_13 = tmp15;
  const tmp3Result14 = quest(tmp4[13]);
  const hasQuestRewardCodeResult = tmp3Result14.hasQuestRewardCode(quest.config);
  c14 = hasQuestRewardCodeResult;
  let intl = tmp3(tmp4[14]).intl;
  const string = intl.string;
  const t = tmp3(tmp4[14]).t;
  const obj4 = onNavigateAway;
  if (claimed) {
    let obj2 = { subtitle: string(t.B2FrZ9), notice: null };
    obj9 = obj2;
  } else if (complete) {
    obj9 = { subtitle: string(t["ij5E/5"]), notice: null };
    const obj3 = { subtitle: string(t["ij5E/5"]), notice: null };
  } else {
    let stringResult = string(t.CLq3uY);
    if (null != guildProfile) {
      let intl2 = tmp3(tmp4[14]).intl;
      const obj5 = { serverName: guildProfile.name };
      stringResult = intl2.formatToPlainString(tmp3(tmp4[14]).t.vKzde0, obj5);
    }
    let str = "failed";
    if ("failed" === checkState) {
      const obj6 = { subtitle: intl5.string(quest(tmp4[14]).t.pfadrC), notice: intl6.string(quest(tmp4[14]).t.PNVeh1) };
      intl5 = tmp3(tmp4[14]).intl;
      intl6 = tmp3(tmp4[14]).intl;
      obj9 = obj6;
    } else if ("rateLimited" === checkState) {
      const obj7 = { subtitle: stringResult, notice: intl4.string(quest(tmp4[14]).t.pIsD81) };
      intl4 = tmp3(tmp4[14]).intl;
      obj9 = obj7;
    } else if ("notJoined" === checkState) {
      const obj8 = { subtitle: stringResult, notice: intl3.string(quest(tmp4[14]).t["GP4/M7"]) };
      intl3 = tmp3(tmp4[14]).intl;
      obj9 = obj8;
    } else {
      obj9 = { subtitle: stringResult, notice: null };
    }
  }
  notice = obj9.notice;
  const subtitle = obj9.subtitle;
  const intl7 = tmp3(tmp4[14]).intl;
  let stringResult1 = intl7.string(tmp3(tmp4[14]).t.cfY4PE);
  if (claimed) {
    const intl8 = tmp3(tmp4[14]).intl;
    const string2 = intl8.string;
    const t2 = tmp3(tmp4[14]).t;
    stringResult1 = string2(hasQuestRewardCodeResult ? t2["0yhcg1"] : t2.B2FrZ9);
  }
  const items1 = [tmp15, notice, complete, QUEST_BOTTOM_SHEET];
  const effect1 = obj4.useEffect(() => {
    let str = "polite";
    const obj = PlatformUtils;
    if (obj.isAndroid()) {
      str = "polite";
      if (QUEST_BOTTOM_SHEET === QuestTypes.QuestContent.QUEST_BOTTOM_SHEET) {
        str = "assertive";
      }
    }
    const tmp4 = closure_13;
    if (tmp4) {
      const AccessibilityAnnouncer3 = tmp(5407).AccessibilityAnnouncer;
      const announce2 = AccessibilityAnnouncer3.announce;
      const intl2 = tmp(1114).intl;
      announce2(intl2.string(intl13.t.jZljlZ), str);
    } else if (null != notice) {
      const AccessibilityAnnouncer2 = tmp(5407).AccessibilityAnnouncer;
      AccessibilityAnnouncer2.announce(tmp5, str);
    } else {
      const tmp7 = complete;
      if (tmp7) {
        const AccessibilityAnnouncer = tmp(5407).AccessibilityAnnouncer;
        const announce = AccessibilityAnnouncer.announce;
        const intl = tmp(1114).intl;
        announce(intl.string(intl13.t.IlqtL9), str);
      }
    }
  }, items1);
  const obj10 = { style: tmp8.header, children: items2 };
  items2 = [complete(sourceQuestContent(tmp4[21]), { quest, size: "md", progress: completedRatio, withAnimation: false, customRingWidth: 4 }), , ];
  const obj11 = { style: tmp8.title, children: items3 };
  items3 = [, ];
  const obj12 = { quest, width: width - 48 - 72 - 24 - 32 };
  items3[0] = complete(sourceQuestContent(tmp4[22]), obj12);
  items3[1] = complete(quest(tmp4[23]).Text, { variant: "body-sm/normal", color: "text-subtle", children: subtitle });
  items2[1] = claimed(c4, obj11);
  const obj13 = { style: tmp8.menu, children: complete(IconButton, obj14) };
  obj14 = { ref: menuButtonRef, size: "sm", variant: str3, accessibilityLabel: intl9.string(quest(tmp4[14]).t["UKOtz+"]), icon: complete(MoreHorizontalIcon, obj15), onPress };
  IconButton = tmp3(tmp4[24]).IconButton;
  str3 = "tertiary";
  if (QUEST_BOTTOM_SHEET === quest(tmp4[5]).QuestContent.QUEST_BAR_MOBILE) {
    str3 = "icon-only";
  }
  intl9 = tmp3(tmp4[14]).intl;
  obj15 = { size: "xs", color: sourceQuestContent(tmp4[4]).colors.INTERACTIVE_TEXT_DEFAULT };
  MoreHorizontalIcon = tmp3(tmp4[25]).MoreHorizontalIcon;
  items2[2] = complete(c4, obj13);
  const items4 = [claimed(c4, obj10), , , ];
  const obj16 = { style: tmp8.content, children: tmp23Result };
  tmp23Result = null != guildProfile;
  if (tmp23Result) {
    const obj17 = { profile: guildProfile, joined: tmp27 };
    tmp27 = complete;
    const tmp24Result = sourceQuestContent(tmp4[26]);
    if (!complete) {
      tmp27 = claimed;
    }
    tmp23Result = tmp23(tmp24Result, obj17);
  }
  items4[1] = complete(c4, obj16);
  let tmp23Result4 = null != notice;
  if (tmp23Result4) {
    const obj18 = { style: tmp8.notice, children: claimed(c4, obj19) };
    obj19 = { style: tmp8.noticeContent, children: items5 };
    const obj20 = { accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: complete(CircleInformationIcon, obj21) };
    obj21 = { size: "custom", style: tmp8.noticeIcon, color: sourceQuestContent(tmp4[4]).colors.ICON_FEEDBACK_INFO, accessible: false };
    CircleInformationIcon = tmp3(tmp4[27]).CircleInformationIcon;
    items5 = [complete(c4, obj20), ];
    let tmp23Result3 = "notJoined" === checkState;
    const obj22 = { style: tmp8.noticeCopy, children: items6 };
    if (tmp23Result3) {
      const obj23 = { variant: "body-md/medium", color: "text-strong", children: intl10.string(quest(tmp4[14]).t.I1oAQ8) };
      const Text = tmp3(tmp4[23]).Text;
      intl10 = tmp3(tmp4[14]).intl;
      tmp23Result3 = tmp23(Text, obj23);
    }
    items6 = [tmp23Result3, ];
    const obj24 = { variant: "body-sm/normal", color: "text-subtle", children: notice };
    items6[1] = complete(quest(tmp4[23]).Text, obj24);
    items5[1] = claimed(c4, obj22);
    tmp23Result4 = tmp23(tmp22, obj18);
  }
  items4[2] = tmp23Result4;
  const items7 = [tmp8.actions, ];
  function openSuspended() {
    const obj = openQuestAccessSuspendedBottomSheet;
    const obj2 = { onNavigateAway };
    const result = obj.openQuestAccessSuspendedBottomSheetWithOptions(obj2);
  }
  const obj25 = { style: items7, children: null };
  const tmp30 = null != notice && tmp8.actionsWithNotice;
  items7[1] = tmp30;
  const obj26 = { style: tmp8.buttons, children: null };
  if (!claimed) {
    let tmp23Result5;
    if (!complete) {
      const obj27 = {
        size: "lg",
        grow: true,
        text: intl11.string(quest(tmp4[14]).t.bnuYkB),
        disabled: null == ACHIEVEMENT_IN_PLATFORM || isQuestAccessSuspended,
        onPressDisabled: tmp31,
        onPress() {
              let tmp2 = null == ACHIEVEMENT_IN_PLATFORM;
              const tmp = ACHIEVEMENT_IN_PLATFORM;
              if (!tmp2) {
                tmp2 = isQuestAccessSuspended;
              }
              if (!tmp2) {
                const JOIN_SERVER = AnalyticsTypes.QuestContentCTA.JOIN_SERVER;
                const obj = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL, adCreativeType: AdCreativeType.AdCreativeType.QUEST, adCreativeId: quest.id, questContentCTA: JOIN_SERVER, surfaceId: QUEST_BOTTOM_SHEET, sourceQuestContent, impressionId: closure_10() };
                const captureAdUserAction = captureAdUserAction2.captureAdUserAction;
                captureAdUserAction2;
                captureAdUserAction(obj);
                const obj2 = LinkingDefault;
                obj2.openURL(tmp.deepLink);
              }
            }
      };
      const Button = tmp3(tmp4[28]).Button;
      intl11 = tmp3(tmp4[14]).intl;
      tmp31 = undefined;
      if (isQuestAccessSuspended) {
        tmp31 = openSuspended;
      }
      const items8 = [complete(Button, obj27), ];
      const obj28 = {
        ref,
        size: "lg",
        grow: true,
        variant: "secondary",
        text: intl12.string(quest(tmp4[14]).t.NO0i5i),
        icon: sourceQuestContent(tmp4[31]),
        loading: tmp15,
        disabled: tmp15,
        onPressDisabled: fn,
        onPress() {
              const tmp = closure_13 || isQuestAccessSuspended;
              if (!tmp) {
                const DEFIBRILLATOR_IN_PLATFORM_STATUS = AnalyticsTypes.QuestContentCTA.DEFIBRILLATOR_IN_PLATFORM_STATUS;
                const obj = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL, adCreativeType: AdCreativeType.AdCreativeType.QUEST, adCreativeId: quest.id, questContentCTA: DEFIBRILLATOR_IN_PLATFORM_STATUS, surfaceId: QUEST_BOTTOM_SHEET, sourceQuestContent, impressionId: closure_10() };
                const captureAdUserAction = captureAdUserAction2.captureAdUserAction;
                captureAdUserAction2;
                captureAdUserAction(obj);
                _undefined();
              }
            }
      };
      const Button2 = tmp3(tmp4[28]).Button;
      intl12 = tmp3(tmp4[14]).intl;
      if (!tmp15) {
        tmp15 = isQuestAccessSuspended;
      }
      fn = undefined;
      if (isQuestAccessSuspended) {
        fn = () => {
          let obj = openQuestAccessSuspendedBottomSheet;
          let obj2 = {
            onNavigateAway,
            onClose() {
              const obj = quest(QUEST_BOTTOM_SHEET[32]);
              const obj2 = { ref, delay: 300 };
              return obj.setAccessibilityFocus(obj2);
            }
          };
          return obj.openQuestAccessSuspendedBottomSheetWithOptions(obj2);
        };
      }
      const obj29 = { children: items8 };
      items8[1] = complete(Button2, obj28);
      tmp23Result5 = tmp20(tmp21, obj29);
    }
    const obj30 = { children: items4 };
    obj26.children = tmp23Result5;
    obj25.children = complete(c4, obj26);
    items4[3] = complete(c4, obj25);
    return claimed(ACHIEVEMENT_IN_PLATFORM, obj30);
  }
  const obj31 = {
    size: "lg",
    grow: true,
    text: stringResult1,
    disabled: claimed,
    loading: isClaiming,
    onPress() {
      let tmp = isQuestAccessSuspended;
      if (!tmp) {
        tmp = claimed && !c14;
        const tmp2 = claimed && !c14;
      }
      if (!tmp) {
        const CLAIM_REWARD = AnalyticsTypes.QuestContentCTA.CLAIM_REWARD;
        const obj = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL, adCreativeType: AdCreativeType.AdCreativeType.QUEST, adCreativeId: quest.id, questContentCTA: CLAIM_REWARD, surfaceId: QUEST_BOTTOM_SHEET, sourceQuestContent, impressionId: closure_10() };
        const captureAdUserAction = captureAdUserAction2.captureAdUserAction;
        captureAdUserAction2;
        captureAdUserAction(obj);
        _undefined2();
      }
    },
    onPressDisabled: tmp33
  };
  const Button3 = tmp3(tmp4[28]).Button;
  if (claimed) {
    claimed = !hasQuestRewardCodeResult;
  }
  if (!claimed) {
    claimed = isQuestAccessSuspended;
  }
  if (!isClaiming) {
    isClaiming = isLoading;
  }
  tmp33 = undefined;
  if (isQuestAccessSuspended) {
    tmp33 = openSuspended;
  }
  tmp23Result5 = tmp23(Button3, obj31);
};
