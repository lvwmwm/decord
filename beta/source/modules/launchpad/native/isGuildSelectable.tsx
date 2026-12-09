// Module ID: 19800
// Function ID: 19801
// Name: isGuildSelectable
// Dependencies: [5040, 5768, 9016, 6046, 2]
// Exports: default

// Module 19800 (isGuildSelectable)
import StageInstanceStore from "StageInstanceStore" /* 5040 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5768 */;
import GuildReadStateStore from "GuildReadStateStore" /* 9016 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6046 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/launchpad/native/isGuildSelectable.tsx");

export default function isGuildSelectable(id) {
  let closure_0 = id;
  let tmp2 = !UserGuildSettingsStore.isMuted(id);
  UserGuildSettingsStore.isMuted(id);
  if (tmp2) {
    let hasUnreadResult = GuildReadStateStore.hasUnread(id);
    if (!hasUnreadResult) {
      const _Object = Object;
      let someResult = Object.keys(StageInstanceStore.getStageInstancesByGuild(id)).length > 0;
      if (!someResult) {
        const allApplicationStreams = ApplicationStreamingStore.getAllApplicationStreams();
        someResult = allApplicationStreams.some((guildId) => guildId.guildId === closure_0);
      }
      hasUnreadResult = someResult;
    }
    tmp2 = hasUnreadResult;
  }
  return tmp2;
};
