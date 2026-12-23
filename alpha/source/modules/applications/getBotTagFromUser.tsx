// Module ID: 10851
// Function ID: 10852
// Name: getBotTagFromUser
// Dependencies: [1368, 2]
// Exports: getBotTagTypeFromUser

// Module 10851 (getBotTagFromUser)
import ApplicationConstants from "ApplicationConstants" /* 1368 */;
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
