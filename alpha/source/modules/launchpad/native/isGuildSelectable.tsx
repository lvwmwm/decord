// Module ID: 20375
// Function ID: 20376
// Name: isGuildSelectable
// Dependencies: [5254, 5986, 9288, 6265, 2]
// Exports: default

// Module 20375 (isGuildSelectable)
import StageInstanceStore from "StageInstanceStore" /* 5254 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5986 */;
import GuildReadStateStore from "GuildReadStateStore" /* 9288 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6265 */;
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
