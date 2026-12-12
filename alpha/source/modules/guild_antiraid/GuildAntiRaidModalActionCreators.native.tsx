// Module ID: 15452
// Function ID: 15453
// Name: GuildAntiRaidModalActionCreators
// Dependencies: [8539, 5809, 15453, 2125, 2]
// Exports: openReportRaidModal

// Module 15452 (GuildAntiRaidModalActionCreators)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import GuildAntiRaidConstants from "GuildAntiRaidConstants" /* 8539 */;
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
  obj.pushLazy(asyncRequire(15453, dependencyMap.paths), obj2, closure_3);
}
