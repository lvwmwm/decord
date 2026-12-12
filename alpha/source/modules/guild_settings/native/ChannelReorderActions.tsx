// Module ID: 18440
// Function ID: 18441
// Name: ChannelReorderActions
// Dependencies: [1113, 4991, 5671, 18441, 2125, 2]
// Exports: getReorderAccessibilityProps, getReorderOptions, openChannelReorderActionSheet

// Module 18440 (ChannelReorderActions)
import intl6 from "intl" /* 1113 */;
import asyncRequire from "asyncRequire" /* 2125 */;
import _modDef4991 from "module_4991" /* 4991 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const f116536 = (action) => null != action.action;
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
  const obj3 = { name: "movetocategory", label: intl3.string(_modDef4991.FINzph), action: reorderActions.moveToCategory };
  intl3 = intl6.intl;
  items[2] = obj3;
  return items.filter(f116536);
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
  const obj3 = { name: "movetocategory", label: intl3.string(_modDef4991.FINzph), action: reorderActions.moveToCategory };
  intl3 = intl6.intl;
  items[2] = obj3;
  let found = items.filter(f116536);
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
    const intl4 = tmp(1113).intl;
    const items1 = [intl4.string(intl6.t["4lAcxv"]), ];
    const intl5 = tmp(1113).intl;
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
    obj.openLazy(asyncRequire(18441, dependencyMap.paths), key, obj2);
  }
}
