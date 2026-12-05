// Module ID: 15219
// Function ID: 15220
// Name: GuildAntiRaidModalActionCreators
// Dependencies: [8499, 5783, 15220, 2124, 2]
// Exports: openReportRaidModal

// Module 15219 (GuildAntiRaidModalActionCreators)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import GuildAntiRaidConstants from "GuildAntiRaidConstants" /* 8499 */;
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
  obj.pushLazy(asyncRequire(15220, dependencyMap.paths), obj2, closure_3);
}
