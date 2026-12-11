// Module ID: 15138
// Function ID: 15139
// Name: openConjureProjectLinkSheet
// Dependencies: [5274, 5809, 15139, 2]
// Exports: default

// Module 15138 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 15139 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5274 */;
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
