// Module ID: 20274
// Function ID: 20275
// Name: isGuildSelectable
// Dependencies: [5183, 5916, 9197, 6195, 2]
// Exports: default

// Module 20274 (isGuildSelectable)
import StageInstanceStore from "StageInstanceStore" /* 5183 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5916 */;
import GuildReadStateStore from "GuildReadStateStore" /* 9197 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6195 */;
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
