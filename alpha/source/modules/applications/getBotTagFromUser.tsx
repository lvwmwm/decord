// Module ID: 10856
// Function ID: 10857
// Name: getBotTagFromUser
// Dependencies: [1368, 2]
// Exports: getBotTagTypeFromUser

// Module 10856 (getBotTagFromUser)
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
