// Module ID: 15148
// Function ID: 15149
// Name: GuildAntiRaidModalActionCreators
// Dependencies: [8433, 5719, 15149, 2123, 2]
// Exports: openReportRaidModal

// Module 15148 (GuildAntiRaidModalActionCreators)
import asyncRequire from "asyncRequire" /* 2123 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import GuildAntiRaidConstants from "GuildAntiRaidConstants" /* 8433 */;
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
  obj.pushLazy(asyncRequire(15149, dependencyMap.paths), obj2, closure_3);
}
