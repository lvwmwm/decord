// Module ID: 12190
// Function ID: 12191
// Name: conjureMakeYourOwnServerId
// Dependencies: [7704, 2]
// Exports: default

// Module 12190 (conjureMakeYourOwnServerId)
import ConjureGuildExperiment from "ConjureGuildExperiment" /* 7704 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/conjureMakeYourOwnServerId.tsx");

export default function conjureMakeYourOwnServerId(guildId) {
  let tmp = null;
  if (null != guildId) {
    tmp = null;
    const obj2 = { guildId, location: "openConjureMakeYourOwn" };
    const obj = ConjureGuildExperiment;
    if (obj.isConjureGuildEnabled(obj2)) {
      tmp = guildId;
    }
  }
  return tmp;
};
