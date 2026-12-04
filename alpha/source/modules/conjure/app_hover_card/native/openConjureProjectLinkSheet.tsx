// Module ID: 14925
// Function ID: 14926
// Name: openConjureProjectLinkSheet
// Dependencies: [5251, 5783, 14926, 2]
// Exports: default

// Module 14925 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 14926 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5251 */;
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
