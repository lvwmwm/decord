// Module ID: 15767
// Function ID: 15768
// Name: GuildAntiRaidModalActionCreators
// Dependencies: [8612, 5875, 15768, 2127, 2]
// Exports: openReportRaidModal

// Module 15767 (GuildAntiRaidModalActionCreators)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import GuildAntiRaidConstants from "GuildAntiRaidConstants" /* 8612 */;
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
  obj.pushLazy(asyncRequire(15768, dependencyMap.paths), obj2, closure_3);
}
