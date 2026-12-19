// Module ID: 10738
// Function ID: 10739
// Name: getBotTagFromUser
// Dependencies: [1367, 2]
// Exports: getBotTagTypeFromUser

// Module 10738 (getBotTagFromUser)
import ApplicationConstants from "ApplicationConstants" /* 1367 */;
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
