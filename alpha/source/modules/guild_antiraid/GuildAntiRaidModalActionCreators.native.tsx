// Module ID: 16066
// Function ID: 16067
// Name: GuildAntiRaidModalActionCreators
// Dependencies: [8712, 5974, 16067, 2128, 2]
// Exports: openReportRaidModal

// Module 16066 (GuildAntiRaidModalActionCreators)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import GuildAntiRaidConstants from "GuildAntiRaidConstants" /* 8712 */;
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
  obj.pushLazy(asyncRequire(16067, dependencyMap.paths), obj2, closure_3);
}
