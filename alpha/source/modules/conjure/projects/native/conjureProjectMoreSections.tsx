// Module ID: 19629
// Function ID: 19630
// Name: conjureProjectMoreSections
// Dependencies: [5552, 1114, 4499, 9280, 15130, 11041, 10947, 12970, 9464, 7998, 8140, 9119, 7505, 11018, 6137, 19630, 6144, 13017, 18487, 11928, 7146, 11181, 19628, 19633, 6142, 2]
// Exports: conjureProjectMoreSections

// Module 19629 (conjureProjectMoreSections)
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import conjureProjectMute from "conjureProjectMute" /* 7998 */;
import openConjureUnpublishUserAppAlertDefault from "openConjureUnpublishUserAppAlert" /* 11181 */;
import conjureProjectActions from "conjureProjectActions" /* 19630 */;
import openConjureRemoveAppAlertDefault from "openConjureRemoveAppAlert" /* 19633 */;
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
  let intl16;
  let intl17;
  let intl18;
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
  const railPin = project.railPin;
  let items1;
  let c5;
  ({ muted, onMove } = project);
  const tmp = preview(project);
  const items = [];
  if (null != railPin) {
    const push15 = items.push;
    if (railPin.pinned) {
      const obj2 = { kind: "action", key: "open-pinned-app", label: intl2.string(removeTarget(4499).g9lhyb), IconComponent: project(9280).ArrowAngleRightUpIcon, onPress: railPin.onOpen };
      intl2 = project(1114).intl;
      push15(obj2);
      const push = items.push;
      const obj3 = { kind: "action", key: "unpin-from-rail", label: intl3.string(removeTarget(4499).fQk4Zq), IconComponent: project(15130).PinUprightSlashIcon, onPress: railPin.onUnpin };
      intl3 = project(1114).intl;
      push(obj3);
    } else {
      let obj = { kind: "action", key: "pin-to-rail", label: intl.string(removeTarget(4499).ACVCM1), IconComponent: project(11041).PinUprightIcon, onPress: railPin.onPin };
      intl = project(1114).intl;
      push15(obj);
    }
  }
  if (null != onOpenSettings) {
    const push2 = items.push;
    const obj4 = { kind: "action", key: "settings", label: intl4.string(removeTarget(4499).I2XSKe), IconComponent: project(10947).SettingsIcon, onPress: onOpenSettings };
    intl4 = project(1114).intl;
    push2(obj4);
  }
  if (null != onShare) {
    const push3 = items.push;
    const obj5 = { kind: "action", key: "share", label: intl5.string(removeTarget(4499).lONy24), IconComponent: project(12970).ShareIcon, onPress: onShare };
    intl5 = project(1114).intl;
    push3(obj5);
  }
  const entry = {
    kind: "switch",
    key: "notifications",
    label: intl6.string(project(1114).t.HcoRu0),
    IconComponent: project(9464).BellIcon,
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
  if (null != pausePreview) {
    const push16 = items1.push;
    const intl19 = tmp19(1114).intl;
    const string = intl19.string;
    const paused = pausePreview.paused;
    const tmp39 = removeTarget(4499);
    const obj6 = { kind: "action", key: "toggle-pause", label: string(paused ? tmp39.ZKd2Cw : tmp39.VHxerm), IconComponent: PauseIcon, onPress: pausePreview.onToggle };
    if (pausePreview.paused) {
      PauseIcon = tmp19(8140).PlayIcon;
    } else {
      PauseIcon = tmp19(9119).PauseIcon;
    }
    push16(obj6);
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
      IconComponent: project(dependencyMap[12]).KeyIcon,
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
    const push5 = items3.push;
    const obj7 = { kind: "action", key: "make-copy", label: intl7.string(removeTarget(4499).XWgAfc), IconComponent: project(11018).PaperPlusIcon, onPress: onMakeCopy };
    intl7 = tmp19(1114).intl;
    push5(obj7);
  }
  if (tmp) {
    const push6 = items3.push;
    const obj8 = { kind: "action", key: "move", label: intl8.string(removeTarget(4499).J9OF2X), IconComponent: project(9280).ArrowAngleRightUpIcon, onPress: onMove };
    intl8 = tmp19(1114).intl;
    push6(obj8);
  }
  const push7 = items3.push;
  const obj9 = {
    kind: "action",
    key: "export",
    label: intl9.string(removeTarget(4499).WsEEP7),
    IconComponent: project(6137).DownloadIcon,
    onPress() {
      const obj = conjureProjectActions;
      return obj.exportConjureProject(project, dependencyMap);
    }
  };
  intl9 = tmp19(1114).intl;
  push7(obj9);
  if (null != onHistory) {
    const push8 = items3.push;
    const obj10 = { kind: "action", key: "history", label: intl10.string(removeTarget(4499)["3hIVou"]), IconComponent: project(6144).ClockIcon, onPress: onHistory };
    intl10 = tmp19(1114).intl;
    push8(obj10);
  }
  if (tmp) {
    const push9 = items3.push;
    const obj11 = {
      kind: "action",
      key: "import",
      label: intl11.string(removeTarget(4499).rWGY3e),
      IconComponent: project(13017).FileUpIcon,
      onPress() {
          const obj = conjureProjectActions;
          return obj.importConjureProject(project, dependencyMap);
        }
    };
    intl11 = tmp19(1114).intl;
    push9(obj11);
  }
  if (null != onDebug) {
    const push10 = items3.push;
    const obj12 = { kind: "action", key: "debug", label: intl12.string(removeTarget(4499)["Q4FN+H"]), IconComponent: project(18487).BugIcon, onPress: onDebug };
    intl12 = tmp19(1114).intl;
    push10(obj12);
  }
  const push11 = items3.push;
  const obj13 = {
    kind: "action",
    key: "copy-project-id",
    label: intl13.string(removeTarget(4499)["nm/zuU"]),
    IconComponent: project(11928).IdIcon,
    onPress() {
      const obj = conjureProjectActions;
      return obj.copyConjureProjectId(project);
    }
  };
  intl13 = tmp19(1114).intl;
  push11(obj13);
  const items4 = [];
  const tmp19Result = project(19630);
  if (tmp19Result.canUnpublishConjureUserApp(project)) {
    const push12 = items4.push;
    const obj14 = {
      kind: "action",
      key: "unpublish",
      label: intl14.string(removeTarget(4499).jYAR58),
      IconComponent: project(7146).CircleXIcon,
      destructive: true,
      onPress() {
          return openConjureUnpublishUserAppAlertDefault(project);
        }
    };
    intl14 = tmp19(1114).intl;
    push12(obj14);
  }
  const tmp19Result2 = project(19628);
  const result = tmp19Result2.conjureAdminUnpublishTarget(project, removeTarget);
  c5 = result;
  if (null != result) {
    const push13 = items4.push;
    const obj15 = {
      kind: "action",
      key: "unpublish-from-server",
      label: intl15.string(removeTarget(4499).mS61Dm),
      IconComponent: project(7146).CircleXIcon,
      destructive: true,
      onPress() {
          const obj = { project, target, action: "remove" };
          return openConjureRemoveAppAlertDefault(obj);
        }
    };
    intl15 = tmp19(1114).intl;
    push13(obj15);
  }
  if (tmp) {
    const push14 = items4.push;
    const obj16 = {
      kind: "action",
      key: "delete",
      label: intl16.string(project(1114).t.oyYWHE),
      IconComponent: project(6142).TrashIcon,
      destructive: true,
      onPress() {
          const obj = conjureProjectActions;
          return obj.deleteConjureProject(project, removeTarget);
        }
    };
    intl16 = tmp19(1114).intl;
    push14(obj16);
  }
  const obj17 = { key: "app", title: intl17.string(removeTarget(4499).Yzad8R), rows: items1 };
  intl17 = tmp19(1114).intl;
  const items5 = [obj17, { key: "general", rows: items }, , ];
  const obj18 = { key: "project", title: intl18.string(removeTarget(4499).JyQ6va), rows: items3 };
  intl18 = tmp19(1114).intl;
  items5[2] = obj18;
  items5[3] = { key: "manage", rows: items4 };
  return items5.filter((rows) => rows.rows.length > 0);
}
