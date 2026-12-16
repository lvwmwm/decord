// Module ID: 20162
// Function ID: 20163
// Name: isGuildSelectable
// Dependencies: [5166, 5891, 9171, 6170, 2]
// Exports: default

// Module 20162 (isGuildSelectable)
import StageInstanceStore from "StageInstanceStore" /* 5166 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5891 */;
import GuildReadStateStore from "GuildReadStateStore" /* 9171 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6170 */;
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
