// Module ID: 19922
// Function ID: 19923
// Name: isGuildSelectable
// Dependencies: [5008, 5732, 8979, 6008, 2]
// Exports: default

// Module 19922 (isGuildSelectable)
import StageInstanceStore from "StageInstanceStore" /* 5008 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5732 */;
import GuildReadStateStore from "GuildReadStateStore" /* 8979 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6008 */;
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
