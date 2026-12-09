// Module ID: 12325
// Function ID: 12326
// Name: conjureMakeYourOwnServerId
// Dependencies: [5075, 7697, 2]
// Exports: default

// Module 12325 (conjureMakeYourOwnServerId)
import ConjureUtils from "ConjureUtils" /* 7697 */;
import GuildStore from "GuildStore" /* 5075 */;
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
