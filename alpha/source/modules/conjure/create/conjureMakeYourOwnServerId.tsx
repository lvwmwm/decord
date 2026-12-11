// Module ID: 12385
// Function ID: 12386
// Name: conjureMakeYourOwnServerId
// Dependencies: [5113, 7736, 2]
// Exports: default

// Module 12385 (conjureMakeYourOwnServerId)
import ConjureUtils from "ConjureUtils" /* 7736 */;
import GuildStore from "GuildStore" /* 5113 */;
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
