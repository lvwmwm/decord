// Module ID: 20239
// Function ID: 20240
// Name: isGuildSelectable
// Dependencies: [5155, 5888, 9169, 6167, 2]
// Exports: default

// Module 20239 (isGuildSelectable)
import StageInstanceStore from "StageInstanceStore" /* 5155 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5888 */;
import GuildReadStateStore from "GuildReadStateStore" /* 9169 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6167 */;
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
