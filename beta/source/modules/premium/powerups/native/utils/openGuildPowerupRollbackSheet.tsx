// Module ID: 13946
// Function ID: 13947
// Name: openGuildPowerupRollbackSheet
// Dependencies: [5832, 13947, 2128, 2]
// Exports: default

// Module 13946 (openGuildPowerupRollbackSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

const GUILD_POWERUP_ROLLBACK_SHEET_KEY = "GUILD_POWERUP_ROLLBACK_SHEET_KEY";
const result = size.fileFinishedImporting("modules/premium/powerups/native/utils/openGuildPowerupRollbackSheet.tsx");
const GUILD_POWERUP_ROLLBACK_SHEET_KEY_export = "GUILD_POWERUP_ROLLBACK_SHEET_KEY";

export default function openGuildPowerupRollbackSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13947, dependencyMap.paths), GUILD_POWERUP_ROLLBACK_SHEET_KEY, arg0);
};
export { GUILD_POWERUP_ROLLBACK_SHEET_KEY_export as GUILD_POWERUP_ROLLBACK_SHEET_KEY };
