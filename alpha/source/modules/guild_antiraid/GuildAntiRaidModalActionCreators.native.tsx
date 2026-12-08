// Module ID: 15345
// Function ID: 15346
// Name: GuildAntiRaidModalActionCreators
// Dependencies: [8478, 5758, 15346, 2124, 2]
// Exports: openReportRaidModal

// Module 15345 (GuildAntiRaidModalActionCreators)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5758 */;
import GuildAntiRaidConstants from "GuildAntiRaidConstants" /* 8478 */;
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
  obj.pushLazy(asyncRequire(15346, dependencyMap.paths), obj2, closure_3);
}
