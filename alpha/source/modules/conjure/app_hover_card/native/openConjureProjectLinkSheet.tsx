// Module ID: 15079
// Function ID: 15080
// Name: openConjureProjectLinkSheet
// Dependencies: [5236, 5772, 15080, 2]
// Exports: default

// Module 15079 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 15080 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5236 */;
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
