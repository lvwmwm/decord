// Module ID: 19991
// Function ID: 19992
// Name: isGuildSelectable
// Dependencies: [5072, 5796, 9042, 6072, 2]
// Exports: default

// Module 19991 (isGuildSelectable)
import StageInstanceStore from "StageInstanceStore" /* 5072 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5796 */;
import GuildReadStateStore from "GuildReadStateStore" /* 9042 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6072 */;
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
