// Module ID: 7940
// Function ID: 7941
// Name: GameServerExperiment
// Dependencies: [5819, 2]
// Exports: getGameServerEnabled, useGameServerEnabled

// Module 7940 (GameServerExperiment)
import createExperiment from "module_5819" /* 5819 */;
import size from "module_2" /* 2 */;

let items;
let obj = { kind: "guild", id: "2025-08_portkey_enabled", label: "GameServer Enabled", defaultConfig: { enabled: false }, treatments: items };
items = [{ id: 1, label: "Enable GameServer", config: { enabled: true } }];
const experiment = createExperiment.createExperiment(obj);
const result = size.fileFinishedImporting("modules/game_server/GameServerExperiment.tsx");

export const GameServerExperiment = experiment;
export function getGameServerEnabled(c0, GuildPowerupsBoostCount) {
  const obj = { guildId: c0, location: GuildPowerupsBoostCount };
  return experiment.getCurrentConfig(obj, { autoTrackExposure: false }).enabled;
}
export function useGameServerEnabled(guildId, GuildPowerupsBoostCount) {
  const obj = { guildId, location: GuildPowerupsBoostCount };
  return experiment.useExperiment(obj, { autoTrackExposure: false }).enabled;
}
