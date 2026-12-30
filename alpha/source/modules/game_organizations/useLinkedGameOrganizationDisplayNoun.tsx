// Module ID: 16031
// Function ID: 16032
// Name: useLinkedGameOrganizationDisplayNoun
// Dependencies: [5262, 12035, 16029, 504, 2]
// Exports: default

// Module 16031 (useLinkedGameOrganizationDisplayNoun)
import GuildStore from "GuildStore" /* 5262 */;
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 12035 */;
import GameOrganizationStore from "GameOrganizationStore" /* 16029 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/game_organizations/useLinkedGameOrganizationDisplayNoun.tsx");

export default function useLinkedGameOrganizationDisplayNoun(arg0) {
  let closure_0;
  _require = arg0;
  const items = [GuildStore, GameOrganizationStore, GameOrganizationApplicationConfigStore];
  const items1 = [arg0];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => {
    const getConfig = GameOrganizationApplicationConfigStore.getConfig;
    const guild = GuildStore.getGuild(closure_0);
    let applicationId;
    const tmp2 = closure_0;
    if (guild != null) {
      const linkedGameOrganization = guild.linkedGameOrganization;
      if (linkedGameOrganization != null) {
        applicationId = linkedGameOrganization.applicationId;
      }
    }
    if (applicationId == null) {
      const gameOrganizationByGuildId = GameOrganizationStore.getGameOrganizationByGuildId(tmp2);
      let applicationId1;
      if (gameOrganizationByGuildId != null) {
        applicationId1 = gameOrganizationByGuildId.applicationId;
      }
      applicationId = applicationId1;
    }
    return getConfig(applicationId).displayNoun;
  }, items1);
};
