// Module ID: 15523
// Function ID: 15524
// Name: openConjureProjectLinkSheet
// Dependencies: [5767, 5973, 12834, 2]
// Exports: default

// Module 15523 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 12834 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5767 */;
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
