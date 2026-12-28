// Module ID: 19554
// Function ID: 19555
// Name: conjureProjectMoreSections
// Dependencies: [5552, 1114, 4499, 10949, 12878, 9466, 7993, 19555, 12849, 8143, 9122, 9283, 11445, 7504, 11020, 6136, 19557, 6143, 12927, 18414, 11911, 7145, 11159, 19553, 19560, 6141, 2]
// Exports: conjureProjectMoreSections

// Module 19554 (conjureProjectMoreSections)
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import conjureProjectMute from "conjureProjectMute" /* 7993 */;
import openConjureUnpublishUserAppAlertDefault from "openConjureUnpublishUserAppAlert" /* 11159 */;
import conjureProjectActions from "conjureProjectActions" /* 19557 */;
import openConjureRemoveAppAlertDefault from "openConjureRemoveAppAlert" /* 19560 */;
import size from "module_2" /* 2 */;

const isProjectOwner = ConjureProjectStore.isProjectOwner;
let result = size.fileFinishedImporting("modules/conjure/projects/native/conjureProjectMoreSections.tsx");

export function conjureProjectMoreSections(project) {
  let PauseIcon;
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
  let pausePreview;
  let preview;
  let stringResult;
  let target;
  project = project.project;
  const removeTarget = project.removeTarget;
  ({ annotate, onOpenSettings, onShare, onRefresh, pausePreview, onOpenChannel, onHistory, openChat: dependencyMap, onMakeCopy, onDebug, preview } = project);
  let items1;
  let c5;
  ({ muted, onMove } = project);
  const tmp = preview(project);
  const items = [];
  if (null != onOpenSettings) {
    let obj = { kind: "action", key: "settings", label: intl.string(removeTarget(4499).I2XSKe), IconComponent: project(10949).SettingsIcon, onPress: onOpenSettings };
    let push = items.push;
    intl = project(1114).intl;
    push(obj);
  }
  if (null != onShare) {
    const push2 = items.push;
    const obj2 = { kind: "action", key: "share", label: intl2.string(removeTarget(4499).lONy24), IconComponent: project(12878).ShareIcon, onPress: onShare };
    intl2 = project(1114).intl;
    push2(obj2);
  }
  const entry = {
    kind: "switch",
    key: "notifications",
    label: intl3.string(project(1114).t.HcoRu0),
    IconComponent: project(9466).BellIcon,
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
    const entry1 = { kind: "switch", key: "annotate", label: intl19.string(removeTarget(4499)["XWU+XF"]), IconComponent: project(19555).ExperimentalDirectSelectIcon, value: null, disabled: null, subLabel: stringResult, closesOnEnable: true, onValueChange: annotate.onToggle };
    const push16 = items1.push;
    intl19 = tmp10(1114).intl;
    ({ active: obj21.value, busy: obj21.disabled } = annotate);
    stringResult = undefined;
    const tmp35 = removeTarget;
    if (annotate.busy) {
      const intl4 = tmp10(1114).intl;
      stringResult = intl4.string(tmp35(4499).bcdhe6);
    }
    push16(entry1);
  }
  if (null != onRefresh) {
    const push4 = items1.push;
    const obj3 = { kind: "action", key: "refresh", label: intl5.string(removeTarget(4499).FZIHQN), IconComponent: project(12849).RefreshIcon, onPress: onRefresh };
    intl5 = tmp10(1114).intl;
    push4(obj3);
  }
  if (null != pausePreview) {
    const push17 = items1.push;
    const intl20 = tmp10(1114).intl;
    const string = intl20.string;
    const paused = pausePreview.paused;
    const tmp37 = removeTarget(4499);
    const obj4 = { kind: "action", key: "toggle-pause", label: string(paused ? tmp37.ZKd2Cw : tmp37.VHxerm), IconComponent: PauseIcon, onPress: pausePreview.onToggle };
    if (pausePreview.paused) {
      PauseIcon = tmp10(8143).PlayIcon;
    } else {
      PauseIcon = tmp10(9122).PauseIcon;
    }
    push17(obj4);
  }
  if (null != onOpenChannel) {
    const push5 = items1.push;
    const obj5 = { kind: "action", key: "open-channel", label: intl6.string(removeTarget(4499).BNaTA3), IconComponent: project(9283).ArrowAngleRightUpIcon, onPress: onOpenChannel };
    intl6 = tmp10(1114).intl;
    push5(obj5);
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
      KeyIcon = project(dependencyMap[12]).RetryIcon;
    } else {
      KeyIcon = project(dependencyMap[13]).KeyIcon;
    }
    return push(obj);
  });
  const items3 = [];
  if (null != onMakeCopy) {
    const push6 = items3.push;
    const obj6 = { kind: "action", key: "make-copy", label: intl7.string(removeTarget(4499).XWgAfc), IconComponent: project(11020).PaperPlusIcon, onPress: onMakeCopy };
    intl7 = tmp10(1114).intl;
    push6(obj6);
  }
  if (tmp) {
    const push7 = items3.push;
    const obj7 = { kind: "action", key: "move", label: intl8.string(removeTarget(4499).J9OF2X), IconComponent: project(9283).ArrowAngleRightUpIcon, onPress: onMove };
    intl8 = tmp10(1114).intl;
    push7(obj7);
  }
  const push8 = items3.push;
  const obj8 = {
    kind: "action",
    key: "export",
    label: intl9.string(removeTarget(4499).WsEEP7),
    IconComponent: project(6136).DownloadIcon,
    onPress() {
      const obj = conjureProjectActions;
      return obj.exportConjureProject(project, dependencyMap);
    }
  };
  intl9 = tmp10(1114).intl;
  push8(obj8);
  if (null != onHistory) {
    const push9 = items3.push;
    const obj9 = { kind: "action", key: "history", label: intl10.string(removeTarget(4499)["3hIVou"]), IconComponent: project(6143).ClockIcon, onPress: onHistory };
    intl10 = tmp10(1114).intl;
    push9(obj9);
  }
  if (tmp) {
    const push10 = items3.push;
    const obj10 = {
      kind: "action",
      key: "import",
      label: intl11.string(removeTarget(4499).rWGY3e),
      IconComponent: project(12927).FileUpIcon,
      onPress() {
          const obj = conjureProjectActions;
          return obj.importConjureProject(project, dependencyMap);
        }
    };
    intl11 = tmp10(1114).intl;
    push10(obj10);
  }
  if (null != onDebug) {
    const push11 = items3.push;
    const obj11 = { kind: "action", key: "debug", label: intl12.string(removeTarget(4499)["Q4FN+H"]), IconComponent: project(18414).BugIcon, onPress: onDebug };
    intl12 = tmp10(1114).intl;
    push11(obj11);
  }
  const push12 = items3.push;
  const obj12 = {
    kind: "action",
    key: "copy-project-id",
    label: intl13.string(removeTarget(4499)["nm/zuU"]),
    IconComponent: project(11911).IdIcon,
    onPress() {
      const obj = conjureProjectActions;
      return obj.copyConjureProjectId(project);
    }
  };
  intl13 = tmp10(1114).intl;
  push12(obj12);
  const items4 = [];
  const tmp10Result = project(19557);
  if (tmp10Result.canUnpublishConjureUserApp(project)) {
    const push13 = items4.push;
    const obj13 = {
      kind: "action",
      key: "unpublish",
      label: intl14.string(removeTarget(4499).jYAR58),
      IconComponent: project(7145).CircleXIcon,
      destructive: true,
      onPress() {
          return openConjureUnpublishUserAppAlertDefault(project);
        }
    };
    intl14 = tmp10(1114).intl;
    push13(obj13);
  }
  const tmp10Result2 = project(19553);
  const result = tmp10Result2.conjureAdminUnpublishTarget(project, removeTarget);
  c5 = result;
  if (null != result) {
    const push14 = items4.push;
    const obj14 = {
      kind: "action",
      key: "unpublish-from-server",
      label: intl15.string(removeTarget(4499).mS61Dm),
      IconComponent: project(7145).CircleXIcon,
      destructive: true,
      onPress() {
          const obj = { project, target, action: "remove" };
          return openConjureRemoveAppAlertDefault(obj);
        }
    };
    intl15 = tmp10(1114).intl;
    push14(obj14);
  }
  if (tmp) {
    const push15 = items4.push;
    const obj15 = {
      kind: "action",
      key: "delete",
      label: intl16.string(project(1114).t.oyYWHE),
      IconComponent: project(6141).TrashIcon,
      destructive: true,
      onPress() {
          const obj = conjureProjectActions;
          return obj.deleteConjureProject(project, removeTarget);
        }
    };
    intl16 = tmp10(1114).intl;
    push15(obj15);
  }
  const items5 = [{ key: "general", rows: items }, , , ];
  const obj16 = { key: "app", title: intl17.string(removeTarget(4499).Yzad8R), rows: items1 };
  intl17 = tmp10(1114).intl;
  items5[1] = obj16;
  const obj17 = { key: "project", title: intl18.string(removeTarget(4499).JyQ6va), rows: items3 };
  intl18 = tmp10(1114).intl;
  items5[2] = obj17;
  items5[3] = { key: "manage", rows: items4 };
  return items5.filter((rows) => rows.rows.length > 0);
}
