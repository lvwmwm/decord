// Module ID: 17743
// Function ID: 17744
// Name: QuestContextMenu
// Dependencies: [109, 19, 9898, 1071, 21, 8275, 8090, 1114, 1662, 9931, 504, 6274, 10072, 10057, 9943, 1383, 6149, 9928, 10074, 9948, 5407, 17699, 6278, 9934, 12978, 17671, 6134, 9945, 7868, 7045, 9936, 10038, 10250, 2]

// Module 17743 (QuestContextMenu)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import intl7 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5407 */;
import CopyIcon from "CopyIcon" /* 6134 */;
import parseURLDefault from "parseURL" /* 6149 */;
import QuestTypes from "QuestTypes" /* 6274 */;
import AdCreativeType from "AdCreativeType" /* 6278 */;
import AssetRegistryDefault from "AssetRegistry" /* 8090 */;
import IconButton2 from "IconButton" /* 8275 */;
import QuestUtils from "QuestUtils" /* 9928 */;
import QuestActionCreators from "QuestActionCreators" /* 9934 */;
import captureAdUserAction from "captureAdUserAction" /* 9936 */;
import QuestTaskUtils from "QuestTaskUtils" /* 9945 */;
import AnalyticsTypes from "AnalyticsTypes" /* 9948 */;
import captureAdUserActionTypes from "captureAdUserActionTypes" /* 10038 */;
import QuestCopyUtils from "QuestCopyUtils" /* 10057 */;
import QuestPlatformUtils from "QuestPlatformUtils" /* 10074 */;
import LinkExternalSmallIcon from "LinkExternalSmallIcon" /* 12978 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 17671 */;
import QuestDisclosureModalActionCreatorsDefault from "QuestDisclosureModalActionCreators" /* 17699 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import react from "react" /* 19 */;
import QuestStore from "QuestStore" /* 9898 */;
import size from "module_2" /* 2 */;

let tmp;
const CheckmarkLargeIcon2 = tmp(7045);
function renderDefaultButton(ref) {
  ref = ref.ref;
  const tmp = _objectWithoutProperties(ref, closure_3);
  const IconButton = IconButton2.IconButton;
  const merged = Object.assign(tmp);
  const intl = intl7.intl;
  const intl2 = intl7.intl;
  return <IconButton ref={ref} icon={AssetRegistryDefault} variant="secondary" accessibilityLabel={intl.string(intl7.t.CAgr1w)} accessibilityHint={intl2.string(intl7.t.hd0b7t)} />;
}
let closure_3 = ["ref"];
const LinkingTypes = Constants.LinkingTypes;
const jsx = Fragment.jsx;
const memoResult = react.memo(function QuestContextMenu(children) {
  let handleResetHasBeenSeenClick;
  children = children.children;
  if (children === undefined) {
    children = handleResetHasBeenSeenClick;
  }
  const quest = children.quest;
  let flag = children.showShareLink;
  if (flag === undefined) {
    flag = false;
  }
  let additionalItems = children.additionalItems;
  if (additionalItems === undefined) {
    additionalItems = [];
  }
  const sourceQuestContent = children.sourceQuestContent;
  flag = undefined;
  let action;
  let callback1;
  let callback2;
  let callback3;
  let callback4;
  let memo;
  let memo1;
  let memo2;
  let shouldShowQuestPreviewOverrides;
  let memo3;
  let tmp = quest;
  const tmp2 = sourceQuestContent;
  let obj = quest(sourceQuestContent[8]);
  const buttonRef = obj.useAnimatedRef();
  let obj2 = quest(sourceQuestContent[9]);
  const questPreviewActions = obj2.useQuestPreviewActions(quest.id);
  const handleComplete = questPreviewActions.handleComplete;
  const handleProgress = questPreviewActions.handleProgress;
  const handleResetDismissibilityClick = questPreviewActions.handleResetDismissibilityClick;
  const handleResetStatusClick = questPreviewActions.handleResetStatusClick;
  const handleOverridePreviewClick = questPreviewActions.handleOverridePreviewClick;
  handleResetHasBeenSeenClick = questPreviewActions.handleResetHasBeenSeenClick;
  let obj3 = quest(sourceQuestContent[10]);
  let items = [handleResetDismissibilityClick];
  const stateFromStores = obj3.useStateFromStores(items, () => handleResetDismissibilityClick.getQuestPreviewOverride(quest(sourceQuestContent[11]).QuestContent.QUEST_BAR_MOBILE), []);
  let obj4 = quest(sourceQuestContent[12]);
  const getQuestImpressionId = obj4.useGetQuestImpressionId();
  let obj5 = quest(sourceQuestContent[13]);
  const externalCtaLabel = obj5.getExternalCtaLabel(quest);
  if (flag) {
    let tmpResult = tmp(tmp2[14]);
    flag = tmpResult.isShareableQuest(quest.config);
  }
  let items1 = [quest, getQuestImpressionId, sourceQuestContent];
  action = handleProgress.useCallback(() => {
    const obj = PlatformUtils;
    let isIOSResult = obj.isIOS();
    if (isIOSResult) {
      const tmp5 = parseURLDefault;
      const tmpResult = QuestCopyUtils;
      isIOSResult = tmp5(tmpResult.getCtaLink(quest.config)).payload.type === LinkingTypes.INVITE;
    }
    if (isIOSResult) {
      const tmpResult3 = QuestUtils;
      const result = tmpResult3.dismissOverlayScreens();
    }
    const tmpResult4 = QuestPlatformUtils;
    const obj2 = { content: QuestTypes.QuestContent.QUEST_HOME_MOBILE, ctaContent: AnalyticsTypes.QuestContentCTA.CONTEXT_MENU_OPEN_GAME_LINK, impressionId: getQuestImpressionId(), sourceQuestContent };
    tmpResult4.openGameLinkDirectly(quest, obj2);
  }, items1);
  let items2 = [flag, quest.id, getQuestImpressionId, sourceQuestContent];
  callback1 = handleProgress.useCallback(() => {
    const tmp = flag;
    if (tmp) {
      const obj = { content: QuestTypes.QuestContent.QUEST_HOME_MOBILE, ctaContent: AnalyticsTypes.QuestContentCTA.CONTEXT_MENU_COPY_LINK, impressionId: getQuestImpressionId(), sourceQuestContent };
      const copyShareLink = QuestCopyUtils.copyShareLink;
      const id = quest.id;
      QuestCopyUtils;
      copyShareLink(id, obj);
      const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl = intl7.intl;
      announce(intl.string(intl7.t["+5kSoW"]));
    }
  }, items2);
  let items3 = [quest, sourceQuestContent, buttonRef];
  callback2 = handleProgress.useCallback(() => {
    const obj = { creative: { type: AdCreativeType.AdCreativeType.QUEST, quest }, isTargetedDisclosure: false, returnRef: buttonRef, trackingCtx: { content: QuestTypes.QuestContent.QUEST_HOME_MOBILE, ctaContent: AnalyticsTypes.QuestContentCTA.CONTEXT_MENU_OPEN_DISCLOSURE, sourceQuestContent } };
    const showModal = QuestDisclosureModalActionCreatorsDefault.showModal;
    ({ type: AdCreativeType.AdCreativeType.QUEST, quest });
    ({ content: QuestTypes.QuestContent.QUEST_HOME_MOBILE, ctaContent: AnalyticsTypes.QuestContentCTA.CONTEXT_MENU_OPEN_DISCLOSURE, sourceQuestContent });
    showModal(obj);
  }, items3);
  const items4 = [quest.id];
  callback3 = handleProgress.useCallback(() => {
    const obj = QuestActionCreators;
    return obj.manuallyStartConsoleQuest(quest.id, true);
  }, items4);
  const items5 = [quest.id];
  callback4 = handleProgress.useCallback(() => {
    const obj = QuestActionCreators;
    return obj.manualStopConsoleQuest(quest.id);
  }, items5);
  const items6 = [externalCtaLabel, action, callback2, flag, callback1];
  memo = handleProgress.useMemo(() => {
    let intl;
    let intl2;
    let items2;
    const items = [{ label: externalCtaLabel, IconComponent: LinkExternalSmallIcon.LinkExternalSmallIcon, action, accessibilityRole: "link" }, ];
    const obj2 = { label: intl.string(intl7.t.GcsZKJ), action: callback2, iconSource: AssetRegistryDefault2 };
    ({ label: externalCtaLabel, IconComponent: LinkExternalSmallIcon.LinkExternalSmallIcon, action, accessibilityRole: "link" });
    intl = intl7.intl;
    items[1] = obj2;
    const tmp4 = flag;
    if (tmp4) {
      const obj3 = { label: intl2.string(intl7.t.WqhZss), IconComponent: CopyIcon.CopyIcon, action: callback1 };
      intl2 = tmp2(1114).intl;
      const items1 = [obj3];
      items2 = items1;
    } else {
      items2 = [];
    }
    HermesBuiltin.arraySpread(items, items2, 2);
    return items;
  }, items6);
  const items7 = [quest, callback3, callback4];
  memo1 = handleProgress.useMemo(() => {
    let intl;
    let intl2;
    let items1;
    const obj = QuestTaskUtils;
    if (obj.isConsoleQuest(quest)) {
      const obj2 = { label: intl.string(intl7.t["1VnJY9"]), action: callback3 };
      intl = tmp(1114).intl;
      const items = [obj2, ];
      const obj3 = { label: intl2.string(intl7.t.NFFOs1), action: callback4 };
      intl2 = tmp(1114).intl;
      items[1] = obj3;
      items1 = items;
    } else {
      items1 = [];
    }
    return items1;
  }, items7);
  const items8 = [memo1, handleComplete, handleResetDismissibilityClick, handleProgress, handleResetStatusClick, handleResetHasBeenSeenClick, quest.id];
  memo2 = handleProgress.useMemo(() => {
    let id;
    let intl;
    let intl2;
    let intl3;
    let intl4;
    let intl5;
    let intl6;
    let obj = {
      label: intl.string(intl7.t.LT8Yck),
      action() {
        return handleProgress(0.9 * Math.random() + 0.03);
      }
    };
    intl = intl7.intl;
    const items = [obj, , , , , ];
    const obj2 = { label: intl2.string(intl7.t.jQEfRT), action: handleComplete };
    intl2 = intl7.intl;
    items[1] = obj2;
    const obj3 = { label: intl3.string(intl7.t.taqkwK), action: handleResetStatusClick };
    intl3 = intl7.intl;
    items[2] = obj3;
    const obj4 = { label: intl4.string(intl7.t.JF6W66), action: handleResetDismissibilityClick };
    intl4 = intl7.intl;
    items[3] = obj4;
    const obj5 = { label: intl5.string(intl7.t["2noI/e"]), action: handleResetHasBeenSeenClick };
    intl5 = intl7.intl;
    items[4] = obj5;
    const obj6 = {
      label: intl6.string(intl7.t.oisrFi),
      action() {
        const obj = quest(sourceQuestContent[28]);
        return obj.copy(id.id);
      }
    };
    const arraySpreadResult = HermesBuiltin.arraySpread(items, memo1, 5);
    intl6 = intl7.intl;
    items[arraySpreadResult] = obj6;
    return items;
  }, items8);
  const tmpResult2 = tmp(tmp2[9]);
  shouldShowQuestPreviewOverrides = tmpResult2.useShouldShowQuestPreviewOverrides(quest);
  const items9 = [handleOverridePreviewClick, quest.id, ];
  let id;
  const useMemo = handleProgress.useMemo;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  items9[2] = id;
  memo3 = useMemo(() => {
    let CheckmarkLargeIcon;
    let intl;
    const obj = {
      label: intl.string(intl7.t.UW1Eqt),
      action() {
        return handleOverridePreviewClick(quest(sourceQuestContent[11]).QuestContent.QUEST_BAR_MOBILE);
      },
      IconComponent: CheckmarkLargeIcon
    };
    intl = intl7.intl;
    let id;
    if (stateFromStores != null) {
      id = stateFromStores.id;
    }
    CheckmarkLargeIcon = undefined;
    if (id === quest.id) {
      CheckmarkLargeIcon = CheckmarkLargeIcon2.CheckmarkLargeIcon;
    }
    return obj;
  }, items9);
  const items10 = [memo, memo2, quest.preview, shouldShowQuestPreviewOverrides, memo3, additionalItems];
  const items11 = [quest.id, getQuestImpressionId, sourceQuestContent];
  const items12 = obj7.useMemo(() => {
    let items1;
    if (null != additionalItems) {
      const items = [memo, tmp2];
      items1 = items;
    } else {
      items1 = [memo];
    }
    const tmp5 = shouldShowQuestPreviewOverrides;
    if (tmp5) {
      const items2 = [memo3];
      items1.push(items2);
    }
    let tmp8 = items1;
    if (quest.preview) {
      const items3 = [];
      items3[HermesBuiltin.arraySpread(items3, items1, 0)] = memo2;
      tmp8 = items3;
    }
    return tmp8;
  }, items10);
  const onOpen = obj7.useCallback(() => {
    const obj = captureAdUserAction;
    const obj2 = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL, adCreativeType: AdCreativeType.AdCreativeType.QUEST, adCreativeId: quest.id, questContentCTA: AnalyticsTypes.QuestContentCTA.OPEN_CONTEXT_MENU, surfaceId: QuestTypes.QuestContent.QUEST_HOME_MOBILE, sourceQuestContent, impressionId: getQuestImpressionId() };
    obj.captureAdUserAction(obj2);
  }, items11);
  return handleOverridePreviewClick(tmp(tmp2[32]).ContextMenu, { items: items12, onOpen, buttonRef, triggerOnTap: true, children });
});
let result = size.fileFinishedImporting("modules/quests/native/QuestContextMenu.tsx");

export default memoResult;
