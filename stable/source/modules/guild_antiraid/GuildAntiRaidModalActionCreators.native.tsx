// Module ID: 15334
// Function ID: 15335
// Name: GuildAntiRaidModalActionCreators
// Dependencies: [8473, 5757, 15335, 2124, 2]
// Exports: openReportRaidModal

// Module 15334 (GuildAntiRaidModalActionCreators)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5757 */;
import GuildAntiRaidConstants from "GuildAntiRaidConstants" /* 8473 */;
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
  obj.pushLazy(asyncRequire(15335, dependencyMap.paths), obj2, closure_3);
}
