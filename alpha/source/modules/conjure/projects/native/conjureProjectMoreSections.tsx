// Module ID: 19377
// Function ID: 19378
// Name: conjureProjectMoreSections
// Dependencies: [5481, 1114, 4462, 10857, 12626, 9374, 7919, 19378, 12621, 9191, 11116, 7434, 10928, 6066, 19380, 6073, 12680, 18211, 11594, 7075, 19384, 19376, 19383, 6071, 2]
// Exports: conjureProjectMoreSections

// Module 19377 (conjureProjectMoreSections)
import ConjureProjectStore from "ConjureProjectStore" /* 5481 */;
import conjureProjectMute from "conjureProjectMute" /* 7919 */;
import conjureProjectActions from "conjureProjectActions" /* 19380 */;
import openConjureRemoveAppAlertDefault from "openConjureRemoveAppAlert" /* 19383 */;
import openConjureUnpublishUserAppAlertDefault from "openConjureUnpublishUserAppAlert" /* 19384 */;
import size from "module_2" /* 2 */;

const isProjectOwner = ConjureProjectStore.isProjectOwner;
let result = size.fileFinishedImporting("modules/conjure/projects/native/conjureProjectMoreSections.tsx");

export function conjureProjectMoreSections(project) {
  let annotate;
  let intl;
  let intl10;
  let intl11;
  let intl12;
  let intl13;
  let intl14;
  let intl15;
  let intl16;
  let intl17;
  let intl18;
  let intl19;
  let intl2;
  let intl3;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let muted;
  let onDebug;
  let onHistory;
  let onMakeCopy;
  let onMove;
  let onOpenChannel;
  let onOpenSettings;
  let onRefresh;
  let onShare;
  let preview;
  let stringResult;
  let target;
  project = project.project;
  const removeTarget = project.removeTarget;
  ({ annotate, onOpenSettings, onShare, onRefresh, onOpenChannel, onHistory, openChat: dependencyMap, onMakeCopy, onDebug, preview } = project);
  let items1;
  let c5;
  ({ muted, onMove } = project);
  const tmp = preview(project);
  const items = [];
  if (null != onOpenSettings) {
    let obj = { kind: "action", key: "settings", label: intl.string(removeTarget(4462).I2XSKe), IconComponent: project(10857).SettingsIcon, onPress: onOpenSettings };
    let push = items.push;
    intl = project(1114).intl;
    push(obj);
  }
  if (null != onShare) {
    const push2 = items.push;
    const obj2 = { kind: "action", key: "share", label: intl2.string(removeTarget(4462).lONy24), IconComponent: project(12626).ShareIcon, onPress: onShare };
    intl2 = project(1114).intl;
    push2(obj2);
  }
  const entry = {
    kind: "switch",
    key: "notifications",
    label: intl3.string(project(1114).t.HcoRu0),
    IconComponent: project(9374).BellIcon,
    value: !muted,
    onValueChange(arg0) {
      const obj = conjureProjectMute;
      return obj.setConjureProjectMuted(project.id, !arg0);
    }
  };
  const push3 = items.push;
  intl3 = project(1114).intl;
  push3(entry);
  items1 = [];
  if (null != annotate) {
    const entry1 = { kind: "switch", key: "annotate", label: intl19.string(removeTarget(4462)["XWU+XF"]), IconComponent: project(19378).ExperimentalDirectSelectIcon, value: null, disabled: null, subLabel: stringResult, closesOnEnable: true, onValueChange: annotate.onToggle };
    const push16 = items1.push;
    intl19 = tmp10(1114).intl;
    ({ active: obj20.value, busy: obj20.disabled } = annotate);
    stringResult = undefined;
    const tmp34 = removeTarget;
    if (annotate.busy) {
      const intl4 = tmp10(1114).intl;
      stringResult = intl4.string(tmp34(4462).bcdhe6);
    }
    push16(entry1);
  }
  if (null != onRefresh) {
    const push4 = items1.push;
    const obj3 = { kind: "action", key: "refresh", label: intl5.string(removeTarget(4462).FZIHQN), IconComponent: project(12621).RefreshIcon, onPress: onRefresh };
    intl5 = tmp10(1114).intl;
    push4(obj3);
  }
  if (null != onOpenChannel) {
    const push5 = items1.push;
    const obj4 = { kind: "action", key: "open-channel", label: intl6.string(removeTarget(4462).BNaTA3), IconComponent: project(9191).ArrowAngleRightUpIcon, onPress: onOpenChannel };
    intl6 = tmp10(1114).intl;
    push5(obj4);
  }
  let items2;
  if (preview != null) {
    items2 = preview.items;
  }
  if (items2 == null) {
    items2 = [];
  }
  const item = items2.forEach((kind, index) => {
    let KeyIcon;
    let closure_0 = kind;
    let obj = {
      kind: "action",
      key: "preview-" + kind.kind + "-" + index,
      label: kind.label,
      IconComponent: KeyIcon,
      onPress() {
        let onPressResult;
        const obj = preview;
        if (preview != null) {
          onPressResult = obj.onPress(kind);
        }
        return onPressResult;
      }
    };
    const push = items1.push;
    if ("refresh" === kind.kind) {
      KeyIcon = project(dependencyMap[10]).RetryIcon;
    } else {
      KeyIcon = project(dependencyMap[11]).KeyIcon;
    }
    return push(obj);
  });
  const items3 = [];
  if (null != onMakeCopy) {
    const push6 = items3.push;
    const obj5 = { kind: "action", key: "make-copy", label: intl7.string(removeTarget(4462).XWgAfc), IconComponent: project(10928).PaperPlusIcon, onPress: onMakeCopy };
    intl7 = tmp10(1114).intl;
    push6(obj5);
  }
  if (tmp) {
    const push7 = items3.push;
    const obj6 = { kind: "action", key: "move", label: intl8.string(removeTarget(4462).J9OF2X), IconComponent: project(9191).ArrowAngleRightUpIcon, onPress: onMove };
    intl8 = tmp10(1114).intl;
    push7(obj6);
  }
  const push8 = items3.push;
  const obj7 = {
    kind: "action",
    key: "export",
    label: intl9.string(removeTarget(4462).WsEEP7),
    IconComponent: project(6066).DownloadIcon,
    onPress() {
      const obj = conjureProjectActions;
      return obj.exportConjureProject(project, dependencyMap);
    }
  };
  intl9 = tmp10(1114).intl;
  push8(obj7);
  if (null != onHistory) {
    const push9 = items3.push;
    const obj8 = { kind: "action", key: "history", label: intl10.string(removeTarget(4462)["3hIVou"]), IconComponent: project(6073).ClockIcon, onPress: onHistory };
    intl10 = tmp10(1114).intl;
    push9(obj8);
  }
  if (tmp) {
    const push10 = items3.push;
    const obj9 = {
      kind: "action",
      key: "import",
      label: intl11.string(removeTarget(4462).rWGY3e),
      IconComponent: project(12680).FileUpIcon,
      onPress() {
          const obj = conjureProjectActions;
          return obj.importConjureProject(project, dependencyMap);
        }
    };
    intl11 = tmp10(1114).intl;
    push10(obj9);
  }
  if (null != onDebug) {
    const push11 = items3.push;
    const obj10 = { kind: "action", key: "debug", label: intl12.string(removeTarget(4462)["Q4FN+H"]), IconComponent: project(18211).BugIcon, onPress: onDebug };
    intl12 = tmp10(1114).intl;
    push11(obj10);
  }
  const push12 = items3.push;
  const obj11 = {
    kind: "action",
    key: "copy-project-id",
    label: intl13.string(removeTarget(4462)["nm/zuU"]),
    IconComponent: project(11594).IdIcon,
    onPress() {
      const obj = conjureProjectActions;
      return obj.copyConjureProjectId(project);
    }
  };
  intl13 = tmp10(1114).intl;
  push12(obj11);
  const items4 = [];
  const tmp10Result = project(19380);
  if (tmp10Result.canUnpublishConjureUserApp(project)) {
    const push13 = items4.push;
    const obj12 = {
      kind: "action",
      key: "unpublish",
      label: intl14.string(removeTarget(4462).jYAR58),
      IconComponent: project(7075).CircleXIcon,
      destructive: true,
      onPress() {
          return openConjureUnpublishUserAppAlertDefault(project);
        }
    };
    intl14 = tmp10(1114).intl;
    push13(obj12);
  }
  const tmp10Result2 = project(19376);
  const result = tmp10Result2.conjureAdminUnpublishTarget(project, removeTarget);
  c5 = result;
  if (null != result) {
    const push14 = items4.push;
    const obj13 = {
      kind: "action",
      key: "unpublish-from-server",
      label: intl15.string(removeTarget(4462).mS61Dm),
      IconComponent: project(7075).CircleXIcon,
      destructive: true,
      onPress() {
          const obj = { project, target, action: "remove" };
          return openConjureRemoveAppAlertDefault(obj);
        }
    };
    intl15 = tmp10(1114).intl;
    push14(obj13);
  }
  if (tmp) {
    const push15 = items4.push;
    const obj14 = {
      kind: "action",
      key: "delete",
      label: intl16.string(project(1114).t.oyYWHE),
      IconComponent: project(6071).TrashIcon,
      destructive: true,
      onPress() {
          const obj = conjureProjectActions;
          return obj.deleteConjureProject(project, removeTarget);
        }
    };
    intl16 = tmp10(1114).intl;
    push15(obj14);
  }
  const items5 = [{ key: "general", rows: items }, , , ];
  const obj15 = { key: "app", title: intl17.string(removeTarget(4462).Yzad8R), rows: items1 };
  intl17 = tmp10(1114).intl;
  items5[1] = obj15;
  const obj16 = { key: "project", title: intl18.string(removeTarget(4462).JyQ6va), rows: items3 };
  intl18 = tmp10(1114).intl;
  items5[2] = obj16;
  items5[3] = { key: "manage", rows: items4 };
  return items5.filter((rows) => rows.rows.length > 0);
}
