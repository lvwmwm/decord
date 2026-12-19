// Module ID: 12708
// Function ID: 12709
// Name: conjureMakeYourOwnServerId
// Dependencies: [5163, 7804, 2]
// Exports: default

// Module 12708 (conjureMakeYourOwnServerId)
import ConjureUtils from "ConjureUtils" /* 7804 */;
import GuildStore from "GuildStore" /* 5163 */;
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
