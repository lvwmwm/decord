// Module ID: 18878
// Function ID: 18879
// Name: ChannelReorderActions
// Dependencies: [1114, 5109, 5834, 18879, 2128, 2]
// Exports: getReorderAccessibilityProps, getReorderOptions, openChannelReorderActionSheet

// Module 18878 (ChannelReorderActions)
import intl6 from "intl" /* 1114 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import _modDef5109 from "module_5109" /* 5109 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const f118919 = (action) => null != action.action;
const result = size.fileFinishedImporting("modules/guild_settings/native/ChannelReorderActions.tsx");

export function getReorderOptions(reorderActions) {
  let intl;
  let intl2;
  let intl3;
  const obj = { name: "moveup", label: intl.string(intl6.t.Yl8E4h), action: reorderActions.moveUp };
  intl = intl6.intl;
  const items = [obj, , ];
  const obj2 = { name: "movedown", label: intl2.string(intl6.t["5PbXSy"]), action: reorderActions.moveDown };
  intl2 = intl6.intl;
  items[1] = obj2;
  const obj3 = { name: "movetocategory", label: intl3.string(_modDef5109.FINzph), action: reorderActions.moveToCategory };
  intl3 = intl6.intl;
  items[2] = obj3;
  return items.filter(f118919);
}
export function getReorderAccessibilityProps(reorderActions) {
  let intl;
  let intl2;
  let intl3;
  let joined;
  const obj = { name: "moveup", label: intl.string(intl6.t.Yl8E4h), action: reorderActions.moveUp };
  intl = intl6.intl;
  const items = [obj, , ];
  const obj2 = { name: "movedown", label: intl2.string(intl6.t["5PbXSy"]), action: reorderActions.moveDown };
  intl2 = intl6.intl;
  items[1] = obj2;
  const obj3 = { name: "movetocategory", label: intl3.string(_modDef5109.FINzph), action: reorderActions.moveToCategory };
  intl3 = intl6.intl;
  items[2] = obj3;
  let found = items.filter(f118919);
  const obj4 = {
    accessibilityActions: found.map((name) => ({ name: name.name, label: name.label })),
    accessibilityHint: joined,
    onAccessibilityAction(nativeEvent) {
      const actionName = nativeEvent.nativeEvent.actionName;
      found = found.find((name) => name.name === actionName);
      let actionResult;
      if (found != null) {
        const action = found.action;
        if (action != null) {
          actionResult = action();
        }
      }
      return actionResult;
    }
  };
  joined = undefined;
  if (found.length > 0) {
    const intl4 = tmp(1114).intl;
    const items1 = [intl4.string(intl6.t["4lAcxv"]), ];
    const intl5 = tmp(1114).intl;
    items1[1] = intl5.string(intl6.t.X2x0MF);
    joined = items1.join(". ");
  }
  return obj4;
}
export function openChannelReorderActionSheet(arg0) {
  let key;
  let name;
  let onClose;
  let options;
  let returnRef;
  let title;
  ({ options, key } = arg0);
  ({ name, title, returnRef, onClose } = arg0);
  if (0 !== options.length) {
    const obj2 = { sheetKey: key, name, title, options, returnRef, onClose };
    const obj = ActionSheetActionCreatorsDefault;
    obj.openLazy(asyncRequire(18879, dependencyMap.paths), key, obj2);
  }
}
