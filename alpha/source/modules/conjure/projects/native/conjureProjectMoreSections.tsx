// Module ID: 19654
// Function ID: 19655
// Name: conjureProjectMoreSections
// Dependencies: [5552, 1114, 4499, 9282, 15218, 11045, 10949, 13091, 9466, 7999, 19655, 8141, 9120, 7505, 11020, 6137, 19657, 11496, 6144, 18520, 12103, 7146, 11185, 19653, 19658, 6142, 2]
// Exports: conjureProjectMoreSections

// Module 19654 (conjureProjectMoreSections)
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import conjureProjectMute from "conjureProjectMute" /* 7999 */;
import openConjureUnpublishUserAppAlertDefault from "openConjureUnpublishUserAppAlert" /* 11185 */;
import conjureProjectActions from "conjureProjectActions" /* 19657 */;
import openConjureRemoveAppAlertDefault from "openConjureRemoveAppAlert" /* 19658 */;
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
  let onOpenChannel;
  let onOpenSettings;
  let onShare;
  let pausePreview;
  let preview;
  let soundToggle;
  let target;
  project = project.project;
  const removeTarget = project.removeTarget;
  ({ onOpenSettings, onShare, pausePreview, onOpenChannel, annotate, soundToggle, onHistory, openChat: dependencyMap, onMakeCopy, onDebug, preview } = project);
  const railPin = project.railPin;
  let items1;
  let c5;
  ({ muted, onMove } = project);
  const tmp = preview(project);
  const items = [];
  if (null != railPin) {
    const push17 = items.push;
    if (railPin.pinned) {
      const obj2 = { kind: "action", key: "open-pinned-app", label: intl2.string(removeTarget(4499).g9lhyb), IconComponent: project(9282).ArrowAngleRightUpIcon, onPress: railPin.onOpen };
      intl2 = project(1114).intl;
      push17(obj2);
      const push = items.push;
      const obj3 = { kind: "action", key: "unpin-from-rail", label: intl3.string(removeTarget(4499).fQk4Zq), IconComponent: project(15218).PinUprightSlashIcon, onPress: railPin.onUnpin };
      intl3 = project(1114).intl;
      push(obj3);
    } else {
      let obj = { kind: "action", key: "pin-to-rail", label: intl.string(removeTarget(4499).ACVCM1), IconComponent: project(11045).PinUprightIcon, onPress: railPin.onPin };
      intl = project(1114).intl;
      push17(obj);
    }
  }
  if (null != onOpenSettings) {
    const push2 = items.push;
    const obj4 = { kind: "action", key: "settings", label: intl4.string(removeTarget(4499).I2XSKe), IconComponent: project(10949).SettingsIcon, onPress: onOpenSettings };
    intl4 = project(1114).intl;
    push2(obj4);
  }
  if (null != onShare) {
    const push3 = items.push;
    const obj5 = { kind: "action", key: "share", label: intl5.string(removeTarget(4499).lONy24), IconComponent: project(13091).ShareIcon, onPress: onShare };
    intl5 = project(1114).intl;
    push3(obj5);
  }
  const entry = {
    kind: "switch",
    key: "notifications",
    label: intl6.string(project(1114).t.HcoRu0),
    IconComponent: project(9466).BellIcon,
    value: !muted,
    onValueChange(arg0) {
      const obj = conjureProjectMute;
      return obj.setConjureProjectMuted(project.id, !arg0);
    }
  };
  const push4 = items.push;
  intl6 = project(1114).intl;
  push4(entry);
  items1 = [];
  if (null != onOpenChannel) {
    const push5 = items1.push;
    const obj6 = { kind: "action", key: "open-channel", label: intl7.string(removeTarget(4499).BNaTA3), IconComponent: project(9282).ArrowAngleRightUpIcon, onPress: onOpenChannel };
    intl7 = tmp19(1114).intl;
    push5(obj6);
  }
  if (null != annotate) {
    const push6 = items1.push;
    ({ disabled: obj8.disabled, onPress: obj8.onPress } = annotate);
    const obj7 = { kind: "action", key: "annotate", label: annotate.label, IconComponent: project(19655).ExperimentalDirectSelectIcon, disabled: null, onPress: null };
    push6(obj7);
  }
  if (null != soundToggle) {
    const obj10 = { kind: "action", key: "toggle-sound", label: null, IconComponent: null, onPress: null };
    ({ label: obj9.label, IconComponent: obj9.IconComponent, onPress: obj9.onPress } = soundToggle);
    items1.push(obj10);
  }
  if (null != pausePreview) {
    const push18 = items1.push;
    const intl20 = tmp19(1114).intl;
    const string = intl20.string;
    const paused = pausePreview.paused;
    const tmp43 = removeTarget(4499);
    const obj11 = { kind: "action", key: "toggle-pause", label: string(paused ? tmp43.ZKd2Cw : tmp43.VHxerm), IconComponent: PauseIcon, onPress: pausePreview.onToggle };
    if (pausePreview.paused) {
      PauseIcon = tmp19(8141).PlayIcon;
    } else {
      PauseIcon = tmp19(9120).PauseIcon;
    }
    push18(obj11);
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
      IconComponent: project(dependencyMap[13]).KeyIcon,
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
    const push7 = items3.push;
    const obj12 = { kind: "action", key: "make-copy", label: intl8.string(removeTarget(4499).XWgAfc), IconComponent: project(11020).PaperPlusIcon, onPress: onMakeCopy };
    intl8 = tmp19(1114).intl;
    push7(obj12);
  }
  if (tmp) {
    const push8 = items3.push;
    const obj13 = { kind: "action", key: "move", label: intl9.string(removeTarget(4499).J9OF2X), IconComponent: project(9282).ArrowAngleRightUpIcon, onPress: onMove };
    intl9 = tmp19(1114).intl;
    push8(obj13);
  }
  const push9 = items3.push;
  const obj14 = {
    kind: "action",
    key: "export",
    label: intl10.string(removeTarget(4499).WsEEP7),
    IconComponent: project(6137).DownloadIcon,
    onPress() {
      const obj = conjureProjectActions;
      return obj.exportConjureProject(project, dependencyMap);
    }
  };
  intl10 = tmp19(1114).intl;
  push9(obj14);
  if (tmp) {
    const push10 = items3.push;
    const obj15 = {
      kind: "action",
      key: "import",
      label: intl11.string(removeTarget(4499).rWGY3e),
      IconComponent: project(11496).FileUpIcon,
      onPress() {
          const obj = conjureProjectActions;
          return obj.importConjureProject(project, dependencyMap);
        }
    };
    intl11 = tmp19(1114).intl;
    push10(obj15);
  }
  if (null != onHistory) {
    const push11 = items3.push;
    const obj16 = { kind: "action", key: "history", label: intl12.string(removeTarget(4499)["3hIVou"]), IconComponent: project(6144).ClockIcon, onPress: onHistory };
    intl12 = tmp19(1114).intl;
    push11(obj16);
  }
  if (null != onDebug) {
    const push12 = items3.push;
    const obj17 = { kind: "action", key: "debug", label: intl13.string(removeTarget(4499)["Q4FN+H"]), IconComponent: project(18520).BugIcon, onPress: onDebug };
    intl13 = tmp19(1114).intl;
    push12(obj17);
  }
  const push13 = items3.push;
  const obj18 = {
    kind: "action",
    key: "copy-project-id",
    label: intl14.string(removeTarget(4499)["nm/zuU"]),
    IconComponent: project(12103).IdIcon,
    onPress() {
      const obj = conjureProjectActions;
      return obj.copyConjureProjectId(project);
    }
  };
  intl14 = tmp19(1114).intl;
  push13(obj18);
  const items4 = [];
  const tmp19Result = project(19657);
  if (tmp19Result.canUnpublishConjureUserApp(project)) {
    const push14 = items4.push;
    const obj19 = {
      kind: "action",
      key: "unpublish",
      label: intl15.string(removeTarget(4499).jYAR58),
      IconComponent: project(7146).CircleXIcon,
      destructive: true,
      onPress() {
          return openConjureUnpublishUserAppAlertDefault(project);
        }
    };
    intl15 = tmp19(1114).intl;
    push14(obj19);
  }
  const tmp19Result2 = project(19653);
  const result = tmp19Result2.conjureAdminUnpublishTarget(project, removeTarget);
  c5 = result;
  if (null != result) {
    const push15 = items4.push;
    const obj20 = {
      kind: "action",
      key: "unpublish-from-server",
      label: intl16.string(removeTarget(4499).mS61Dm),
      IconComponent: project(7146).CircleXIcon,
      destructive: true,
      onPress() {
          const obj = { project, target, action: "remove" };
          return openConjureRemoveAppAlertDefault(obj);
        }
    };
    intl16 = tmp19(1114).intl;
    push15(obj20);
  }
  if (tmp) {
    const push16 = items4.push;
    const obj21 = {
      kind: "action",
      key: "delete",
      label: intl17.string(project(1114).t.oyYWHE),
      IconComponent: project(6142).TrashIcon,
      destructive: true,
      onPress() {
          const obj = conjureProjectActions;
          return obj.deleteConjureProject(project, removeTarget);
        }
    };
    intl17 = tmp19(1114).intl;
    push16(obj21);
  }
  const obj22 = { key: "app", title: intl18.string(removeTarget(4499).Yzad8R), rows: items1 };
  intl18 = tmp19(1114).intl;
  const items5 = [obj22, { key: "general", rows: items }, , ];
  const obj23 = { key: "project", title: intl19.string(removeTarget(4499).JyQ6va), rows: items3 };
  intl19 = tmp19(1114).intl;
  items5[2] = obj23;
  items5[3] = { key: "manage", rows: items4 };
  return items5.filter((rows) => rows.rows.length > 0);
}
