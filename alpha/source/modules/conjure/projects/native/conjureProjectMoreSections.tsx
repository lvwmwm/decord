// Module ID: 19586
// Function ID: 19587
// Name: conjureProjectMoreSections
// Dependencies: [5552, 1114, 4499, 10949, 12952, 9466, 7994, 8143, 9122, 7505, 11020, 9283, 6137, 19587, 6144, 12999, 18428, 11910, 7146, 11159, 19585, 19590, 6142, 2]
// Exports: conjureProjectMoreSections

// Module 19586 (conjureProjectMoreSections)
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import conjureProjectMute from "conjureProjectMute" /* 7994 */;
import openConjureUnpublishUserAppAlertDefault from "openConjureUnpublishUserAppAlert" /* 11159 */;
import conjureProjectActions from "conjureProjectActions" /* 19587 */;
import openConjureRemoveAppAlertDefault from "openConjureRemoveAppAlert" /* 19590 */;
import size from "module_2" /* 2 */;

const isProjectOwner = ConjureProjectStore.isProjectOwner;
let result = size.fileFinishedImporting("modules/conjure/projects/native/conjureProjectMoreSections.tsx");

export function conjureProjectMoreSections(project) {
  let PauseIcon;
  let intl;
  let intl10;
  let intl11;
  let intl12;
  let intl13;
  let intl14;
  let intl15;
  let intl2;
  let intl3;
  let intl4;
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
  let onOpenSettings;
  let onShare;
  let pausePreview;
  let preview;
  let target;
  project = project.project;
  const removeTarget = project.removeTarget;
  ({ onOpenSettings, onShare, pausePreview, onHistory, openChat: dependencyMap, onMakeCopy, onDebug, preview } = project);
  let items1;
  let c5;
  ({ muted, onMove } = project);
  const tmp = preview(project);
  const items = [];
  if (null != onOpenSettings) {
    let obj = { kind: "action", key: "settings", label: intl.string(removeTarget(4499).I2XSKe), IconComponent: project(10949).SettingsIcon, onPress: onOpenSettings };
    const push = items.push;
    intl = project(1114).intl;
    push(obj);
  }
  if (null != onShare) {
    const push2 = items.push;
    const obj2 = { kind: "action", key: "share", label: intl2.string(removeTarget(4499).lONy24), IconComponent: project(12952).ShareIcon, onPress: onShare };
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
  if (null != pausePreview) {
    const push14 = items1.push;
    const intl16 = tmp10(1114).intl;
    const string = intl16.string;
    const paused = pausePreview.paused;
    const tmp30 = removeTarget(4499);
    const obj3 = { kind: "action", key: "toggle-pause", label: string(paused ? tmp30.ZKd2Cw : tmp30.VHxerm), IconComponent: PauseIcon, onPress: pausePreview.onToggle };
    if (pausePreview.paused) {
      PauseIcon = tmp10(8143).PlayIcon;
    } else {
      PauseIcon = tmp10(9122).PauseIcon;
    }
    push14(obj3);
  }
  let items2;
  if (preview != null) {
    items2 = preview.items;
  }
  if (items2 == null) {
    items2 = [];
  }
  const item = items2.forEach((kind, index) => {
    let closure_0 = kind;
    let obj = {
      kind: "action",
      key: "preview-" + kind.kind + "-" + index,
      label: kind.label,
      IconComponent: project(dependencyMap[9]).KeyIcon,
      onPress() {
        let onPressResult;
        const obj = preview;
        if (preview != null) {
          onPressResult = obj.onPress(kind);
        }
        return onPressResult;
      }
    };
    return items1.push(obj);
  });
  const items3 = [];
  if (null != onMakeCopy) {
    const push4 = items3.push;
    const obj4 = { kind: "action", key: "make-copy", label: intl4.string(removeTarget(4499).XWgAfc), IconComponent: project(11020).PaperPlusIcon, onPress: onMakeCopy };
    intl4 = tmp10(1114).intl;
    push4(obj4);
  }
  if (tmp) {
    const push5 = items3.push;
    const obj5 = { kind: "action", key: "move", label: intl5.string(removeTarget(4499).J9OF2X), IconComponent: project(9283).ArrowAngleRightUpIcon, onPress: onMove };
    intl5 = tmp10(1114).intl;
    push5(obj5);
  }
  const push6 = items3.push;
  const obj6 = {
    kind: "action",
    key: "export",
    label: intl6.string(removeTarget(4499).WsEEP7),
    IconComponent: project(6137).DownloadIcon,
    onPress() {
      const obj = conjureProjectActions;
      return obj.exportConjureProject(project, dependencyMap);
    }
  };
  intl6 = tmp10(1114).intl;
  push6(obj6);
  if (null != onHistory) {
    const push7 = items3.push;
    const obj7 = { kind: "action", key: "history", label: intl7.string(removeTarget(4499)["3hIVou"]), IconComponent: project(6144).ClockIcon, onPress: onHistory };
    intl7 = tmp10(1114).intl;
    push7(obj7);
  }
  if (tmp) {
    const push8 = items3.push;
    const obj8 = {
      kind: "action",
      key: "import",
      label: intl8.string(removeTarget(4499).rWGY3e),
      IconComponent: project(12999).FileUpIcon,
      onPress() {
          const obj = conjureProjectActions;
          return obj.importConjureProject(project, dependencyMap);
        }
    };
    intl8 = tmp10(1114).intl;
    push8(obj8);
  }
  if (null != onDebug) {
    const push9 = items3.push;
    const obj9 = { kind: "action", key: "debug", label: intl9.string(removeTarget(4499)["Q4FN+H"]), IconComponent: project(18428).BugIcon, onPress: onDebug };
    intl9 = tmp10(1114).intl;
    push9(obj9);
  }
  const push10 = items3.push;
  const obj10 = {
    kind: "action",
    key: "copy-project-id",
    label: intl10.string(removeTarget(4499)["nm/zuU"]),
    IconComponent: project(11910).IdIcon,
    onPress() {
      const obj = conjureProjectActions;
      return obj.copyConjureProjectId(project);
    }
  };
  intl10 = tmp10(1114).intl;
  push10(obj10);
  const items4 = [];
  const tmp10Result = project(19587);
  if (tmp10Result.canUnpublishConjureUserApp(project)) {
    const push11 = items4.push;
    const obj11 = {
      kind: "action",
      key: "unpublish",
      label: intl11.string(removeTarget(4499).jYAR58),
      IconComponent: project(7146).CircleXIcon,
      destructive: true,
      onPress() {
          return openConjureUnpublishUserAppAlertDefault(project);
        }
    };
    intl11 = tmp10(1114).intl;
    push11(obj11);
  }
  const tmp10Result2 = project(19585);
  const result = tmp10Result2.conjureAdminUnpublishTarget(project, removeTarget);
  c5 = result;
  if (null != result) {
    const push12 = items4.push;
    const obj12 = {
      kind: "action",
      key: "unpublish-from-server",
      label: intl12.string(removeTarget(4499).mS61Dm),
      IconComponent: project(7146).CircleXIcon,
      destructive: true,
      onPress() {
          const obj = { project, target, action: "remove" };
          return openConjureRemoveAppAlertDefault(obj);
        }
    };
    intl12 = tmp10(1114).intl;
    push12(obj12);
  }
  if (tmp) {
    const push13 = items4.push;
    const obj13 = {
      kind: "action",
      key: "delete",
      label: intl13.string(project(1114).t.oyYWHE),
      IconComponent: project(6142).TrashIcon,
      destructive: true,
      onPress() {
          const obj = conjureProjectActions;
          return obj.deleteConjureProject(project, removeTarget);
        }
    };
    intl13 = tmp10(1114).intl;
    push13(obj13);
  }
  const obj14 = { key: "app", title: intl14.string(removeTarget(4499).Yzad8R), rows: items1 };
  intl14 = tmp10(1114).intl;
  const items5 = [obj14, { key: "general", rows: items }, , ];
  const obj15 = { key: "project", title: intl15.string(removeTarget(4499).JyQ6va), rows: items3 };
  intl15 = tmp10(1114).intl;
  items5[2] = obj15;
  items5[3] = { key: "manage", rows: items4 };
  return items5.filter((rows) => rows.rows.length > 0);
}
