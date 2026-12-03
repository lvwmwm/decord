// Module ID: 14855
// Function ID: 14856
// Name: openConjureProjectLinkSheet
// Dependencies: [5187, 5719, 14856, 2]
// Exports: default

// Module 14855 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 14856 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5187 */;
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
