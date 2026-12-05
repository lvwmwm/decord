// Module ID: 14996
// Function ID: 14997
// Name: openConjureProjectLinkSheet
// Dependencies: [5219, 5754, 14997, 2]
// Exports: default

// Module 14996 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 14997 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5219 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/openConjureProjectLinkSheet.tsx");

export default function openConjureProjectLinkSheet(arg0, arg1) {
  const obj = ModalActionCreatorsDefault;
  obj.popAll();
  const tmp2 = openConjureAppProfileSheetDefault;
  let guildId = SelectedGuildStore.getGuildId();
  if (guildId == null) {
    guildId = null;
  }
  tmp2(arg0, guildId, arg1);
};
