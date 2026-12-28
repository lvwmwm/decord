// Module ID: 12881
// Function ID: 12882
// Name: conjureMakeYourOwnServerId
// Dependencies: [5262, 7905, 2]
// Exports: default

// Module 12881 (conjureMakeYourOwnServerId)
import ConjureUtils from "ConjureUtils" /* 7905 */;
import GuildStore from "GuildStore" /* 5262 */;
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
