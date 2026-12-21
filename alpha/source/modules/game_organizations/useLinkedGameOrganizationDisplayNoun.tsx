// Module ID: 15764
// Function ID: 15765
// Name: useLinkedGameOrganizationDisplayNoun
// Dependencies: [5163, 11898, 15762, 504, 2]
// Exports: default

// Module 15764 (useLinkedGameOrganizationDisplayNoun)
import GuildStore from "GuildStore" /* 5163 */;
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 11898 */;
import GameOrganizationStore from "GameOrganizationStore" /* 15762 */;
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
