// Module ID: 18796
// Function ID: 18797
// Name: openDetailsActionSheet
// Dependencies: [8924, 5619, 18762, 2124, 2]
// Exports: openDetailsActionSheet

// Module 18796 (openDetailsActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import ICYMIActionCreatorsDefault from "ICYMIActionCreators" /* 8924 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/icymi/native/util/openDetailsActionSheet.tsx");

export function openDetailsActionSheet(arg0) {
  let channelId;
  let guildId;
  let id;
  let type;
  ({ id, type } = arg0);
  ({ guildId, channelId } = arg0);
  const obj = ICYMIActionCreatorsDefault;
  obj.itemInteracted(id, type, "overflow_menu");
  const obj2 = ICYMIActionCreatorsDefault;
  obj2.feedItemActioned({ itemId: id, itemType: type, actionParameters: { actionGestureType: "press", actionTargetElement: "overflow_menu_button", actionIntentType: "open", actionDestinationType: null } });
  const obj3 = ActionSheetActionCreatorsDefault;
  obj3.openLazy(asyncRequire(18762, dependencyMap.paths), "ItemDetailsActionSheet", { guildId, channelId, id });
}
