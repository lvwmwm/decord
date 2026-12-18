// Module ID: 15321
// Function ID: 15322
// Name: openConjureProjectLinkSheet
// Dependencies: [5697, 5903, 12576, 2]
// Exports: default

// Module 15321 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 12576 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5697 */;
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
