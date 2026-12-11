// Module ID: 15123
// Function ID: 15124
// Name: openConjureProjectLinkSheet
// Dependencies: [5270, 5806, 15124, 2]
// Exports: default

// Module 15123 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 15124 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5270 */;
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
