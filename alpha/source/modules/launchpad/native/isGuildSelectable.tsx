// Module ID: 19933
// Function ID: 19934
// Name: isGuildSelectable
// Dependencies: [5092, 5819, 9076, 6097, 2]
// Exports: default

// Module 19933 (isGuildSelectable)
import StageInstanceStore from "StageInstanceStore" /* 5092 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5819 */;
import GuildReadStateStore from "GuildReadStateStore" /* 9076 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6097 */;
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
