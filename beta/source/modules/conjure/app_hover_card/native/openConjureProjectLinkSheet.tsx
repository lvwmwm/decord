// Module ID: 15510
// Function ID: 15511
// Name: openConjureProjectLinkSheet
// Dependencies: [5765, 5971, 12824, 2]
// Exports: default

// Module 15510 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 12824 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5765 */;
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
