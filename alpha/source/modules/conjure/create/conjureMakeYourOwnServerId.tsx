// Module ID: 12599
// Function ID: 12600
// Name: conjureMakeYourOwnServerId
// Dependencies: [5179, 7822, 2]
// Exports: default

// Module 12599 (conjureMakeYourOwnServerId)
import ConjureUtils from "ConjureUtils" /* 7822 */;
import GuildStore from "GuildStore" /* 5179 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/conjureMakeYourOwnServerId.tsx");

export default function conjureMakeYourOwnServerId(arg0) {
  let guild = null;
  if (null != arg0) {
    guild = GuildStore.getGuild(arg0);
  }
  let id = null;
  if (null != guild) {
    id = null;
    const obj = ConjureUtils;
    if (obj.canStartConjureProject(guild, "openConjureMakeYourOwn")) {
      id = guild.id;
    }
  }
  return id;
};
