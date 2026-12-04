// Module ID: 15218
// Function ID: 15219
// Name: GuildAntiRaidModalActionCreators
// Dependencies: [8498, 5783, 15219, 2124, 2]
// Exports: openReportRaidModal

// Module 15218 (GuildAntiRaidModalActionCreators)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import GuildAntiRaidConstants from "GuildAntiRaidConstants" /* 8498 */;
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
  obj.pushLazy(asyncRequire(15219, dependencyMap.paths), obj2, closure_3);
}
