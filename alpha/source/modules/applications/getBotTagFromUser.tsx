// Module ID: 10650
// Function ID: 10651
// Name: getBotTagFromUser
// Dependencies: [1366, 2]
// Exports: getBotTagTypeFromUser

// Module 10650 (getBotTagFromUser)
import ApplicationConstants from "ApplicationConstants" /* 1366 */;
import size from "module_2" /* 2 */;

const BotTagTypes = ApplicationConstants.BotTagTypes;
const result = size.fileFinishedImporting("modules/applications/getBotTagFromUser.tsx");

export function getBotTagTypeFromUser(user) {
  let BOT;
  if (user.isSystemUser()) {
    BOT = BotTagTypes.SYSTEM_DM;
  } else if (user.bot) {
    BOT = BotTagTypes.BOT;
  }
  return BOT;
}
