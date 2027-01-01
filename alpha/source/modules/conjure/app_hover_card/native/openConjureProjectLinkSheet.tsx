// Module ID: 15699
// Function ID: 15700
// Name: openConjureProjectLinkSheet
// Dependencies: [5768, 5974, 13053, 2]
// Exports: default

// Module 15699 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 13053 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5768 */;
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
