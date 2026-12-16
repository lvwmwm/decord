// Module ID: 15249
// Function ID: 15250
// Name: openConjureProjectLinkSheet
// Dependencies: [5342, 5878, 15250, 2]
// Exports: default

// Module 15249 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 15250 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5342 */;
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
