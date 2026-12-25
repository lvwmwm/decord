// Module ID: 15903
// Function ID: 15904
// Name: GuildAntiRaidModalActionCreators
// Dependencies: [8714, 5973, 15904, 2128, 2]
// Exports: openReportRaidModal

// Module 15903 (GuildAntiRaidModalActionCreators)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import GuildAntiRaidConstants from "GuildAntiRaidConstants" /* 8714 */;
import size from "module_2" /* 2 */;

let closure_3 = GuildAntiRaidConstants.GUILD_REPORT_RAID_MOBILE_KEY;
const result = size.fileFinishedImporting("modules/guild_antiraid/GuildAntiRaidModalActionCreators.native.tsx");

export function openReportRaidModal(id) {
  let obj = ModalActionCreatorsDefault;
  const obj2 = {
    onCloseModal: function handleClose() {
      const obj = ModalActionCreatorsDefault;
      obj.popWithKey(closure_1_3);
    },
    guildId: id
  };
  obj.pushLazy(asyncRequire(15904, dependencyMap.paths), obj2, closure_3);
}
