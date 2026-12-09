// Module ID: 15371
// Function ID: 15372
// Name: GuildAntiRaidModalActionCreators
// Dependencies: [8493, 5772, 15372, 2125, 2]
// Exports: openReportRaidModal

// Module 15371 (GuildAntiRaidModalActionCreators)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
import GuildAntiRaidConstants from "GuildAntiRaidConstants" /* 8493 */;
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
  obj.pushLazy(asyncRequire(15372, dependencyMap.paths), obj2, closure_3);
}
