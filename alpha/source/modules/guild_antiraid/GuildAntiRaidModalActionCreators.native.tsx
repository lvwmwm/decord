// Module ID: 15544
// Function ID: 15545
// Name: GuildAntiRaidModalActionCreators
// Dependencies: [8615, 5878, 15545, 2126, 2]
// Exports: openReportRaidModal

// Module 15544 (GuildAntiRaidModalActionCreators)
import asyncRequire from "asyncRequire" /* 2126 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import GuildAntiRaidConstants from "GuildAntiRaidConstants" /* 8615 */;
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
  obj.pushLazy(asyncRequire(15545, dependencyMap.paths), obj2, closure_3);
}
