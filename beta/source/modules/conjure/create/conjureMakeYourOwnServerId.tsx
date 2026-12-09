// Module ID: 12279
// Function ID: 12280
// Name: conjureMakeYourOwnServerId
// Dependencies: [5057, 7679, 2]
// Exports: default

// Module 12279 (conjureMakeYourOwnServerId)
import ConjureUtils from "ConjureUtils" /* 7679 */;
import GuildStore from "GuildStore" /* 5057 */;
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
