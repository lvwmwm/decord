// Module ID: 15053
// Function ID: 15054
// Name: openConjureProjectLinkSheet
// Dependencies: [5222, 5758, 15054, 2]
// Exports: default

// Module 15053 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5758 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 15054 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5222 */;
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
