// Module ID: 19261
// Function ID: 19262
// Name: conjureProjectMoreSections
// Dependencies: [5489, 1114, 4451, 10829, 13026, 9348, 7891, 19262, 14015, 9165, 11085, 7409, 10900, 6042, 19264, 6049, 12586, 14018, 18063, 11563, 7050, 19268, 19260, 19267, 6047, 2]
// Exports: conjureProjectMoreSections

// Module 19261 (conjureProjectMoreSections)
import ConjureProjectStore from "ConjureProjectStore" /* 5489 */;
import conjureProjectMute from "conjureProjectMute" /* 7891 */;
import conjureProjectActions from "conjureProjectActions" /* 19264 */;
import openConjureRemoveAppAlertDefault from "openConjureRemoveAppAlert" /* 19267 */;
import openConjureUnpublishUserAppAlertDefault from "openConjureUnpublishUserAppAlert" /* 19268 */;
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
  let intl20;
  let intl3;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let muted;
  let onConnectTool;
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
  ({ annotate, onOpenSettings, onShare, onRefresh, onOpenChannel, onHistory, openChat: dependencyMap, onMakeCopy, onDebug, onConnectTool, preview } = project);
  let items1;
  let c5;
  ({ muted, onMove } = project);
  const tmp = preview(project);
  const items = [];
  if (null != onOpenSettings) {
    let obj = { kind: "action", key: "settings", label: intl.string(removeTarget(4451).I2XSKe), IconComponent: project(10829).SettingsIcon, onPress: onOpenSettings };
    let push = items.push;
    intl = project(1114).intl;
    push(obj);
  }
  if (null != onShare) {
    const push2 = items.push;
    const obj2 = { kind: "action", key: "share", label: intl2.string(removeTarget(4451).lONy24), IconComponent: project(13026).ShareIcon, onPress: onShare };
    intl2 = project(1114).intl;
    push2(obj2);
  }
  const entry = {
    kind: "switch",
    key: "notifications",
    label: intl3.string(project(1114).t.HcoRu0),
    IconComponent: project(9348).BellIcon,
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
    const entry1 = { kind: "switch", key: "annotate", label: intl20.string(removeTarget(4451)["XWU+XF"]), IconComponent: project(19262).ExperimentalDirectSelectIcon, value: null, disabled: null, subLabel: stringResult, closesOnEnable: true, onValueChange: annotate.onToggle };
    const push17 = items1.push;
    intl20 = tmp10(1114).intl;
    ({ active: obj21.value, busy: obj21.disabled } = annotate);
    stringResult = undefined;
    const tmp35 = removeTarget;
    if (annotate.busy) {
      const intl4 = tmp10(1114).intl;
      stringResult = intl4.string(tmp35(4451).bcdhe6);
    }
    push17(entry1);
  }
  if (null != onRefresh) {
    const push4 = items1.push;
    const obj3 = { kind: "action", key: "refresh", label: intl5.string(removeTarget(4451).FZIHQN), IconComponent: project(14015).RefreshIcon, onPress: onRefresh };
    intl5 = tmp10(1114).intl;
    push4(obj3);
  }
  if (null != onOpenChannel) {
    const push5 = items1.push;
    const obj4 = { kind: "action", key: "open-channel", label: intl6.string(removeTarget(4451).BNaTA3), IconComponent: project(9165).ArrowAngleRightUpIcon, onPress: onOpenChannel };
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
    const obj5 = { kind: "action", key: "make-copy", label: intl7.string(removeTarget(4451).XWgAfc), IconComponent: project(10900).PaperPlusIcon, onPress: onMakeCopy };
    intl7 = tmp10(1114).intl;
    push6(obj5);
  }
  if (tmp) {
    const push7 = items3.push;
    const obj6 = { kind: "action", key: "move", label: intl8.string(removeTarget(4451).J9OF2X), IconComponent: project(9165).ArrowAngleRightUpIcon, onPress: onMove };
    intl8 = tmp10(1114).intl;
    push7(obj6);
  }
  const push8 = items3.push;
  const obj7 = {
    kind: "action",
    key: "export",
    label: intl9.string(removeTarget(4451).WsEEP7),
    IconComponent: project(6042).DownloadIcon,
    onPress() {
      const obj = conjureProjectActions;
      return obj.exportConjureProject(project, dependencyMap);
    }
  };
  intl9 = tmp10(1114).intl;
  push8(obj7);
  if (null != onHistory) {
    const push9 = items3.push;
    const obj8 = { kind: "action", key: "history", label: intl10.string(removeTarget(4451)["3hIVou"]), IconComponent: project(6049).ClockIcon, onPress: onHistory };
    intl10 = tmp10(1114).intl;
    push9(obj8);
  }
  if (tmp) {
    const push10 = items3.push;
    const obj9 = {
      kind: "action",
      key: "import",
      label: intl11.string(removeTarget(4451).rWGY3e),
      IconComponent: project(12586).FileUpIcon,
      onPress() {
          const obj = conjureProjectActions;
          return obj.importConjureProject(project, dependencyMap);
        }
    };
    intl11 = tmp10(1114).intl;
    push10(obj9);
  }
  if (null != onConnectTool) {
    const push11 = items3.push;
    const obj10 = { kind: "action", key: "connect-tool", label: intl12.string(removeTarget(4451).yOIql5), IconComponent: project(14018).LinkPlusIcon, onPress: onConnectTool };
    intl12 = tmp10(1114).intl;
    push11(obj10);
  }
  if (null != onDebug) {
    const push12 = items3.push;
    const obj11 = { kind: "action", key: "debug", label: intl13.string(removeTarget(4451)["Q4FN+H"]), IconComponent: project(18063).BugIcon, onPress: onDebug };
    intl13 = tmp10(1114).intl;
    push12(obj11);
  }
  const push13 = items3.push;
  const obj12 = {
    kind: "action",
    key: "copy-project-id",
    label: intl14.string(removeTarget(4451)["nm/zuU"]),
    IconComponent: project(11563).IdIcon,
    onPress() {
      const obj = conjureProjectActions;
      return obj.copyConjureProjectId(project);
    }
  };
  intl14 = tmp10(1114).intl;
  push13(obj12);
  const items4 = [];
  const tmp10Result = project(19264);
  if (tmp10Result.canUnpublishConjureUserApp(project)) {
    const push14 = items4.push;
    const obj13 = {
      kind: "action",
      key: "unpublish",
      label: intl15.string(removeTarget(4451).jYAR58),
      IconComponent: project(7050).CircleXIcon,
      destructive: true,
      onPress() {
          return openConjureUnpublishUserAppAlertDefault(project);
        }
    };
    intl15 = tmp10(1114).intl;
    push14(obj13);
  }
  const tmp10Result2 = project(19260);
  const result = tmp10Result2.conjureAdminUnpublishTarget(project, removeTarget);
  c5 = result;
  if (null != result) {
    const push15 = items4.push;
    const obj14 = {
      kind: "action",
      key: "unpublish-from-server",
      label: intl16.string(removeTarget(4451).mS61Dm),
      IconComponent: project(7050).CircleXIcon,
      destructive: true,
      onPress() {
          const obj = { project, target, action: "remove" };
          return openConjureRemoveAppAlertDefault(obj);
        }
    };
    intl16 = tmp10(1114).intl;
    push15(obj14);
  }
  if (tmp) {
    const push16 = items4.push;
    const obj15 = {
      kind: "action",
      key: "delete",
      label: intl17.string(project(1114).t.oyYWHE),
      IconComponent: project(6047).TrashIcon,
      destructive: true,
      onPress() {
          const obj = conjureProjectActions;
          return obj.deleteConjureProject(project, removeTarget);
        }
    };
    intl17 = tmp10(1114).intl;
    push16(obj15);
  }
  const items5 = [{ key: "general", rows: items }, , , ];
  const obj16 = { key: "app", title: intl18.string(removeTarget(4451).Yzad8R), rows: items1 };
  intl18 = tmp10(1114).intl;
  items5[1] = obj16;
  const obj17 = { key: "project", title: intl19.string(removeTarget(4451).JyQ6va), rows: items3 };
  intl19 = tmp10(1114).intl;
  items5[2] = obj17;
  items5[3] = { key: "manage", rows: items4 };
  return items5.filter((rows) => rows.rows.length > 0);
}
