// Module ID: 17674
// Function ID: 17675
// Name: QuestDockContextMenuActionSheet
// Dependencies: [5, 19, 6269, 1071, 21, 5832, 17673, 14992, 6276, 10052, 1114, 6272, 9943, 9931, 10033, 7876, 15489, 8418, 10069, 7874, 9938, 17675, 9923, 7104, 9929, 17677, 14994, 9926, 9642, 17678, 17680, 17682, 7149, 8439, 6132, 7866, 10658, 17684, 2]
// Exports: default

// Module 17674 (QuestDockContextMenuActionSheet)
import Constants from "Constants" /* 1071 */;
import intl9 from "intl" /* 1114 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import QuestConstants from "QuestConstants" /* 6269 */;
import QuestTypes from "QuestTypes" /* 6272 */;
import AdCreativeType from "AdCreativeType" /* 6276 */;
import ClipboardUtils from "ClipboardUtils" /* 7866 */;
import ActionSheetRow8 from "ActionSheetRow" /* 7876 */;
import _mod8418 from "module_8418" /* 8418 */;
import openUserSettings from "openUserSettings" /* 8439 */;
import QuestUtils from "QuestUtils" /* 9923 */;
import QuestActionCreators from "QuestActionCreators" /* 9929 */;
import captureAdUserAction2 from "captureAdUserAction" /* 9931 */;
import AnalyticsTypes from "AnalyticsTypes" /* 9943 */;
import captureAdUserActionTypes from "captureAdUserActionTypes" /* 10033 */;
import QuestCopyUtils from "QuestCopyUtils" /* 10052 */;
import QuestPlatformUtils from "QuestPlatformUtils" /* 10069 */;
import CircleQuestionIcon from "CircleQuestionIcon" /* 10658 */;
import QuestDisclosureModalActionCreatorsDefault from "QuestDisclosureModalActionCreators" /* 17684 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let c1, dependencyMap;

let metroImportAll;
let metroImportDefault;
function closeQuestSheets() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet("QuestDockContextMenuActionSheet");
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.hideActionSheet("QuestBottomSheet");
}
function QuestDockPreviewTools(quest) {
  let FormLabel;
  let FormLabel2;
  let FormLabel3;
  let FormLabel4;
  let FormLabel5;
  let FormLabel6;
  let FormLabel7;
  let Icon;
  let Icon2;
  let Icon3;
  let Icon4;
  let Icon5;
  let Icon6;
  let Icon7;
  let _undefined;
  let _undefined2;
  let _undefined3;
  let _undefined4;
  let c2;
  let c3;
  let c4;
  let c5;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let items;
  let obj10;
  let obj11;
  let obj13;
  let obj14;
  let obj16;
  let obj17;
  let obj19;
  let obj20;
  let obj22;
  let obj23;
  let obj4;
  let obj5;
  let obj7;
  let obj8;
  quest = quest.quest;
  const onNavigateAway = quest.onNavigateAway;
  dependencyMap = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  let obj = quest(9926);
  const questPreviewActions = obj.useQuestPreviewActions(quest.id);
  ({ handleComplete: c2, handleProgress: c3, handleResetDismissibilityClick: c4, handleResetStatusClick: c5 } = questPreviewActions);
  let obj2 = { title: intl.string(quest(1114).t["Ape+mm"]), hasIcons: true, children: items };
  const Group = quest(7876).ActionSheetRow.Group;
  intl = quest(1114).intl;
  let obj3 = {
    icon: closure_7(Icon, obj4),
    label: closure_7(FormLabel, obj5),
    onPress() {
      _undefined();
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet();
    }
  };
  const ActionSheetRow = quest(7876).ActionSheetRow;
  obj4 = { IconComponent: quest(9642).TrophyIcon };
  Icon = quest(7876).ActionSheetRow.Icon;
  obj5 = { text: intl2.string(quest(1114).t.jQEfRT) };
  FormLabel = quest(8418).FormLabel;
  intl2 = quest(1114).intl;
  items = [closure_7(ActionSheetRow, obj3), , , , , , ];
  const obj6 = {
    icon: closure_7(Icon2, obj7),
    label: closure_7(FormLabel2, obj8),
    onPress() {
      _undefined2(0.9 * Math.random() + 0.03);
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet();
    }
  };
  const ActionSheetRow2 = quest(7876).ActionSheetRow;
  obj7 = { IconComponent: quest(17678).RedoIcon };
  Icon2 = quest(7876).ActionSheetRow.Icon;
  obj8 = { text: intl3.string(quest(1114).t.cKSLr4) };
  FormLabel2 = quest(8418).FormLabel;
  intl3 = quest(1114).intl;
  items[1] = closure_7(ActionSheetRow2, obj6);
  const obj9 = {
    icon: closure_7(Icon3, obj10),
    label: closure_7(FormLabel3, obj11),
    onPress() {
      _undefined4();
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet();
    }
  };
  const ActionSheetRow3 = quest(7876).ActionSheetRow;
  obj10 = { IconComponent: quest(17680).UndoIcon };
  Icon3 = quest(7876).ActionSheetRow.Icon;
  obj11 = { text: intl4.string(quest(1114).t.taqkwK) };
  FormLabel3 = quest(8418).FormLabel;
  intl4 = quest(1114).intl;
  items[2] = closure_7(ActionSheetRow3, obj9);
  const obj12 = {
    icon: closure_7(Icon4, obj13),
    label: closure_7(FormLabel4, obj14),
    onPress() {
      _undefined3();
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet();
    }
  };
  const ActionSheetRow4 = quest(7876).ActionSheetRow;
  obj13 = { IconComponent: quest(17682).UnsendIcon };
  Icon4 = quest(7876).ActionSheetRow.Icon;
  obj14 = { text: intl5.string(quest(1114).t.JF6W66) };
  FormLabel4 = quest(8418).FormLabel;
  intl5 = quest(1114).intl;
  items[3] = closure_7(ActionSheetRow4, obj12);
  const obj15 = {
    icon: closure_7(Icon5, obj16),
    label: closure_7(FormLabel5, obj17),
    onPress() {
      const items = [quest.id];
      const obj = QuestActionCreators;
      obj.markAdContentUnseen(AdCreativeType.AdCreativeType.QUEST, items);
      const obj2 = ActionSheetActionCreatorsDefault;
      obj2.hideActionSheet();
    }
  };
  const ActionSheetRow5 = quest(7876).ActionSheetRow;
  obj16 = { IconComponent: quest(7149).EyeIcon };
  Icon5 = quest(7876).ActionSheetRow.Icon;
  obj17 = { text: intl6.string(quest(1114).t["lL6/zF"]) };
  FormLabel5 = quest(8418).FormLabel;
  intl6 = quest(1114).intl;
  items[4] = closure_7(ActionSheetRow5, obj15);
  const obj18 = {
    icon: closure_7(Icon6, obj19),
    label: closure_7(FormLabel6, obj20),
    onPress() {
      let obj3;
      onNavigateAway();
      const obj2 = { screen: UserSettingsSections.QUEST_PREVIEW_TOOL_2, params: obj3 };
      obj3 = { questId: quest.id };
      const obj = openUserSettings;
      obj.openUserSettings(obj2);
      const obj4 = ActionSheetActionCreatorsDefault;
      obj4.hideActionSheet("QuestDockContextMenuActionSheet");
      const obj5 = ActionSheetActionCreatorsDefault;
      obj5.hideActionSheet("QuestBottomSheet");
    }
  };
  const ActionSheetRow6 = quest(7876).ActionSheetRow;
  obj19 = { IconComponent: quest(7149).EyeIcon };
  Icon6 = quest(7876).ActionSheetRow.Icon;
  obj20 = { text: intl7.string(quest(1114).t.tx5Ax5) };
  FormLabel6 = quest(8418).FormLabel;
  intl7 = quest(1114).intl;
  items[5] = closure_7(ActionSheetRow6, obj18);
  const obj21 = {
    icon: closure_7(Icon7, obj22),
    label: closure_7(FormLabel7, obj23),
    onPress() {
      const obj = ClipboardUtils;
      obj.copy(quest.id);
      const obj2 = ActionSheetActionCreatorsDefault;
      obj2.hideActionSheet();
    }
  };
  const ActionSheetRow7 = quest(7876).ActionSheetRow;
  obj22 = { IconComponent: quest(6132).CopyIcon };
  Icon7 = quest(7876).ActionSheetRow.Icon;
  obj23 = { text: intl8.string(quest(1114).t.oisrFi) };
  FormLabel7 = quest(8418).FormLabel;
  intl8 = quest(1114).intl;
  items[6] = closure_7(ActionSheetRow7, obj21);
  return closure_8(Group, obj2);
}
function QuestDockShareRow(quest) {
  let FormLabel;
  let Icon;
  let intl;
  let obj2;
  let obj3;
  quest = quest.quest;
  let obj = {
    icon: closure_7(Icon, obj2),
    label: closure_7(FormLabel, obj3),
    onPress() {
      const obj = QuestCopyUtils;
      const obj2 = { content: QuestTypes.QuestContent.QUEST_BAR_MOBILE, ctaContent: AnalyticsTypes.QuestContentCTA.CONTEXT_MENU_COPY_LINK, sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE };
      obj.copyShareLink(quest.id, obj2);
      const obj3 = ActionSheetActionCreatorsDefault;
      obj3.hideActionSheet();
    }
  };
  const ActionSheetRow = quest(7876).ActionSheetRow;
  obj2 = { IconComponent: quest(6132).CopyIcon };
  Icon = quest(7876).ActionSheetRow.Icon;
  obj3 = { text: intl.string(quest(1114).t.WqhZss) };
  FormLabel = quest(8418).FormLabel;
  intl = quest(1114).intl;
  return closure_7(ActionSheetRow, obj);
}
function QuestDockDisclosureRow(arg0) {
  let FormLabel;
  let Icon;
  let creative;
  let intl;
  let obj2;
  let obj3;
  ({ creative: require, onNavigateAway: importDefault } = arg0);
  let obj = {
    icon: closure_7(Icon, obj2),
    label: closure_7(FormLabel, obj3),
    onPress() {
      importDefault();
      const obj2 = { creative: require, isTargetedDisclosure: true, trackingCtx: { content: QuestTypes.QuestContent.QUEST_BAR_MOBILE, ctaContent: AnalyticsTypes.QuestContentCTA.CONTEXT_MENU_OPEN_DISCLOSURE, sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE } };
      const obj = QuestDisclosureModalActionCreatorsDefault;
      ({ content: QuestTypes.QuestContent.QUEST_BAR_MOBILE, ctaContent: AnalyticsTypes.QuestContentCTA.CONTEXT_MENU_OPEN_DISCLOSURE, sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE });
      obj.showModal(obj2);
      const obj4 = ActionSheetActionCreatorsDefault;
      obj4.hideActionSheet("QuestDockContextMenuActionSheet");
      const obj5 = ActionSheetActionCreatorsDefault;
      obj5.hideActionSheet("QuestBottomSheet");
    }
  };
  const ActionSheetRow = ActionSheetRow8.ActionSheetRow;
  obj2 = { IconComponent: CircleQuestionIcon.CircleQuestionIcon };
  Icon = ActionSheetRow8.ActionSheetRow.Icon;
  obj3 = { text: intl.string(intl9.t.GcsZKJ) };
  FormLabel = _mod8418.FormLabel;
  intl = intl9.intl;
  return closure_7(ActionSheetRow, obj);
}
let _asyncToGenerator = _asyncToGenerator_mod;
let QuestsExperimentLocations = QuestConstants.QuestsExperimentLocations;
const UserSettingsSections = Constants.UserSettingsSections;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockContextMenuActionSheet.tsx");

export default function QuestDockContextMenuActionSheet(creative) {
  let FormLabel;
  let Icon;
  let Icon2;
  let Icon3;
  let buttonLabel;
  let closure_3;
  let closure_5;
  let intl3;
  let obj11;
  let obj12;
  let obj5;
  let obj8;
  let obj9;
  let stringResult;
  let stringResult1;
  creative = creative.creative;
  const onClose = creative.onClose;
  let onNavigateAway = creative.onNavigateAway;
  let obj3;
  function handleNavigateAway() {
    closure_3.current = true;
    if (onNavigateAway != null) {
      tmp();
    }
  }
  function trackInternalClick(ActionSheetRow) {
    const tmp = captureAdUserAction2;
    const captureAdUserAction = tmp.captureAdUserAction;
    const obj = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL, questContentCTA: ActionSheetRow, surfaceId: QuestTypes.QuestContent.QUEST_BAR_MOBILE, sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE };
    const merged = Object.assign(closure_5);
    captureAdUserAction(obj);
  }
  const impressionId = creative.impressionId;
  _asyncToGenerator = handleNavigateAway.useRef(false);
  const items = [onClose];
  const effect = handleNavigateAway.useEffect(() => {
    let ref;
    return () => {
      if (!ref.current) {
        if (onClose != null) {
          tmp();
        }
      }
    };
  }, items);
  const tmp3 = onNavigateAway;
  let obj = creative(onNavigateAway[6]);
  QuestsExperimentLocations = obj.getCreativeAnalyticsParams(creative);
  const QuestHomeBountiesFeatureGateExperiment = creative(onNavigateAway[7]).QuestHomeBountiesFeatureGateExperiment;
  let obj2 = { location: QuestsExperimentLocations.QUESTS_BAR_MOBILE };
  const tmp4 = creative.type !== creative(onNavigateAway[8]).AdCreativeType.QUEST && !QuestHomeBountiesFeatureGateExperiment.useConfig(obj2).enabled;
  let type = creative.type;
  if (creative(tmp3[8]).AdCreativeType.QUEST === type) {
    const tmp2Result = creative(tmp3[9]);
    buttonLabel = tmp2Result.getExternalCtaLabel(creative.quest);
    const intl2 = tmp2(tmp3[10]).intl;
    stringResult = intl2.string(tmp2(tmp3[10]).t.LLLLPD);
  } else if (creative(tmp3[8]).AdCreativeType.BOUNTY === type) {
    buttonLabel = creative.bounty.cta.buttonLabel;
    const intl = tmp2(tmp3[10]).intl;
    stringResult = intl.string(tmp2(tmp3[10]).t.QUe9zz);
  } else if (creative(tmp3[8]).AdCreativeType.PLAYABLE === type) {
    buttonLabel = creative.playable.cta.buttonLabel;
    const intl5 = tmp2(tmp3[10]).intl;
    stringResult = intl5.string(tmp2(tmp3[10]).t.QUe9zz);
  }
  obj3 = { content: tmp2(tmp3[11]).QuestContent.QUEST_BAR_MOBILE, ctaContent: tmp2(tmp3[12]).QuestContentCTA.CONTEXT_MENU_OPEN_GAME_LINK, impressionId, sourceQuestContent: tmp2(tmp3[11]).QuestContent.QUEST_BAR_MOBILE };
  let obj4 = {
    icon: trackInternalClick(Icon, obj5),
    label: trackInternalClick(tmp2(tmp3[17]).FormLabel, { text: buttonLabel }),
    onPress() {
      closure_3.current = true;
      if (onNavigateAway != null) {
        tmp();
      }
      const type = creative.type;
      if (AdCreativeType.AdCreativeType.QUEST === type) {
        const tmp4Result = QuestPlatformUtils;
        tmp4Result.openGameLinkDirectly(creative.quest, obj3);
      } else if (AdCreativeType.AdCreativeType.BOUNTY === type) {
        const obj = { adContentId: creative.bounty.id, adCreativeType: AdCreativeType.AdCreativeType.BOUNTY, cta: creative.bounty.cta };
        const openAdGameLinkDirectly = QuestPlatformUtils.openAdGameLinkDirectly;
        QuestPlatformUtils;
        const result = openAdGameLinkDirectly(obj, obj3);
      } else if (AdCreativeType.AdCreativeType.PLAYABLE === type) {
        const obj2 = { adContentId: creative.playable.id, adCreativeType: AdCreativeType.AdCreativeType.PLAYABLE, cta: creative.playable.cta };
        const openAdGameLinkDirectly2 = QuestPlatformUtils.openAdGameLinkDirectly;
        QuestPlatformUtils;
        const result1 = openAdGameLinkDirectly2(obj2, obj3);
      }
      obj3 = ActionSheetActionCreatorsDefault;
      obj3.hideActionSheet("QuestDockContextMenuActionSheet");
      const obj4 = ActionSheetActionCreatorsDefault;
      obj4.hideActionSheet("QuestBottomSheet");
    }
  };
  const ActionSheetRow = tmp2(tmp3[15]).ActionSheetRow;
  obj5 = { IconComponent: tmp2(tmp3[16]).LinkExternalMediumIcon };
  Icon = tmp2(tmp3[15]).ActionSheetRow.Icon;
  let tmp8 = closure_8;
  const tmp7 = trackInternalClick(ActionSheetRow, obj4);
  const ActionSheet = tmp2(tmp3[19]).ActionSheet;
  const items1 = [tmp7, ];
  const Group = tmp2(tmp3[15]).ActionSheetRow.Group;
  let tmp6Result = null;
  if (creative.type === creative(tmp3[8]).AdCreativeType.QUEST) {
    tmp6Result = null;
    const tmp2Result2 = creative(tmp3[20]);
    if (tmp2Result2.isShareableQuest(creative.quest.config)) {
      let obj6 = { quest: creative.quest };
      tmp6Result = tmp6(QuestDockShareRow, obj6);
    }
  }
  items1[1] = tmp6Result;
  const children = [tmp8(Group, { hasIcons: true, children: items1 }), , ];
  let tmp6Result3 = null;
  const Group2 = tmp2(tmp3[15]).ActionSheetRow.Group;
  if (!tmp4) {
    let obj7 = {
      icon: tmp6(Icon2, obj8),
      label: tmp6(tmp2(tmp3[17]).FormLabel, obj9),
      onPress() {
          closure_3.current = true;
          if (onNavigateAway != null) {
            tmp();
          }
          const CONTEXT_MENU_LEARN_MORE = AnalyticsTypes.QuestContentCTA.CONTEXT_MENU_LEARN_MORE;
          const tmp5 = captureAdUserAction2;
          const captureAdUserAction = tmp5.captureAdUserAction;
          const obj = { type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL, questContentCTA: CONTEXT_MENU_LEARN_MORE, surfaceId: QuestTypes.QuestContent.QUEST_BAR_MOBILE, sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE };
          const merged = Object.assign(closure_5);
          captureAdUserAction(obj);
          const type = creative.type;
          const tmp8 = creative;
          if (AdCreativeType.AdCreativeType.QUEST === type) {
            const obj2 = { scrollToQuestId: tmp8.quest.id, fromContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE };
            const openQuestHome2 = QuestUtils.openQuestHome;
            QuestUtils;
            openQuestHome2(obj2);
          } else if (AdCreativeType.AdCreativeType.BOUNTY === type) {
            obj3 = { fromContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE };
            const openQuestHome = QuestUtils.openQuestHome;
            QuestUtils;
            openQuestHome(obj3);
          }
          const obj4 = ActionSheetActionCreatorsDefault;
          obj4.hideActionSheet("QuestDockContextMenuActionSheet");
          const obj5 = ActionSheetActionCreatorsDefault;
          obj5.hideActionSheet("QuestBottomSheet");
        }
    };
    const ActionSheetRow2 = tmp2(tmp3[15]).ActionSheetRow;
    obj8 = { IconComponent: onClose(tmp3[21]) };
    Icon2 = tmp2(tmp3[15]).ActionSheetRow.Icon;
    obj9 = { text: stringResult };
    tmp6Result3 = tmp6(ActionSheetRow2, obj7);
  }
  const items3 = [tmp6Result3, tmp6(QuestDockDisclosureRow, { creative, onNavigateAway: handleNavigateAway }), ];
  const obj10 = {
    icon: trackInternalClick(Icon3, obj11),
    label: trackInternalClick(FormLabel, obj12),
    subLabel: stringResult1,
    onPress: _asyncToGenerator(async (arg0, value) => {
      let c2;
      let closure_0;
      if (onNavigateAway === 2) {
        onNavigateAway = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          onNavigateAway = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              onNavigateAway = 3;
              throw value;
            } else if (arg0 === 2) {
              onNavigateAway = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              handleNavigateAway();
              trackInternalClick(tmp(onNavigateAway[12]).QuestContentCTA.CONTEXT_MENU_HIDE_CONTENT);
              const type = creative.type;
              const tmp36 = creative;
              if (tmp(onNavigateAway[8]).AdCreativeType.QUEST === type) {
                const obj6 = tmp(onNavigateAway[24]);
                const dismissQuestContentResult = obj6.dismissQuestContent(tmp36.quest.id, tmp(onNavigateAway[11]).QuestContent.QUEST_BAR_MOBILE);
                closeQuestSheets();
                c1 = 1;
                onNavigateAway = 1;
                const obj7 = { value: dismissQuestContentResult, done: false };
                return obj7;
              } else {
                const obj4 = tmp(onNavigateAway[26]);
                const dismissAdContentResult = obj4.dismissAdContent(closure_5, tmp(onNavigateAway[11]).QuestContent.QUEST_BAR_MOBILE);
                closeQuestSheets();
                c1 = 2;
                onNavigateAway = 1;
                const obj8 = { value: dismissAdContentResult, done: false };
                return obj8;
              }
            }
          } else if (1 === tmp4) {
            if (arg0 === 1) {
              onNavigateAway = 3;
              throw value;
            } else if (arg0 === 2) {
              onNavigateAway = 3;
              const obj9 = { value, done: true };
              return obj9;
            } else {
              const obj2 = tmp(onNavigateAway[25]);
              const result = obj2.displayQuestDismissalToast();
            }
          } else if (arg0 === 1) {
            onNavigateAway = 3;
            throw value;
          } else if (arg0 === 2) {
            onNavigateAway = 3;
            const obj = { value, done: true };
            return obj;
          }
          onNavigateAway = 3;
          return { value: "JSON", done: null };
        } catch (tmp26) {
          onNavigateAway = 3;
          throw tmp26;
        }
      }
    })
  };
  const ActionSheetRow3 = tmp2(tmp3[15]).ActionSheetRow;
  obj11 = { IconComponent: creative(tmp3[23]).XSmallIcon };
  Icon3 = tmp2(tmp3[15]).ActionSheetRow.Icon;
  obj12 = { text: intl3.string(creative(tmp3[10]).t.NN79E9) };
  FormLabel = tmp2(tmp3[17]).FormLabel;
  intl3 = tmp2(tmp3[10]).intl;
  stringResult1 = undefined;
  if (!tmp4) {
    const intl4 = tmp2(tmp3[10]).intl;
    stringResult1 = intl4.string(tmp2(tmp3[10]).t.V6htN5);
  }
  const obj13 = { hasIcons: true, children: items3 };
  items3[2] = trackInternalClick(ActionSheetRow3, obj10);
  children[1] = tmp8(Group2, obj13);
  let tmp6Result4 = null;
  if (creative.type === creative(tmp3[8]).AdCreativeType.QUEST) {
    tmp6Result4 = null;
    if (creative.quest.preview) {
      const obj14 = { quest: creative.quest, onNavigateAway: handleNavigateAway };
      tmp6Result4 = tmp6(QuestDockPreviewTools, obj14);
    }
  }
  children[2] = tmp6Result4;
  return tmp8(ActionSheet, { children });
};
