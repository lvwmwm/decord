// Module ID: 12400
// Function ID: 12401
// Name: conjureMakeYourOwnServerId
// Dependencies: [5115, 7737, 2]
// Exports: default

// Module 12400 (conjureMakeYourOwnServerId)
import ConjureUtils from "ConjureUtils" /* 7737 */;
import GuildStore from "GuildStore" /* 5115 */;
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
