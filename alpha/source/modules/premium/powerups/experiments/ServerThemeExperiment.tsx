// Module ID: 13242
// Function ID: 13243
// Name: ServerThemeExperiment
// Dependencies: [5568, 2]
// Exports: getServerThemeRollbackEnabled, useServerThemeRollbackEnabled

// Module 13242 (ServerThemeExperiment)
import createExperiment from "module_5568" /* 5568 */;
import size from "module_2" /* 2 */;

let items;
let obj = { kind: "guild", id: "2026-04_server_theme", label: "Server Theme", defaultConfig: { enabled: false, rollbackEnabled: false }, treatments: items };
items = [{ id: 0, label: "Control", config: { enabled: false, rollbackEnabled: false } }, { id: 1, label: "Enable Server Theme", config: { enabled: true, rollbackEnabled: false } }, { id: 2, label: "Rollback UI for Server Theme", config: { enabled: true, rollbackEnabled: true } }];
const experiment = createExperiment.createExperiment(obj);
const result = size.fileFinishedImporting("modules/premium/powerups/experiments/ServerThemeExperiment.tsx");

export const ServerThemeExperiment = experiment;
export function getServerThemeRollbackEnabled(guildId, location) {
  const obj = { guildId, location };
  return experiment.getCurrentConfig(obj, { autoTrackExposure: false }).rollbackEnabled;
}
export function useServerThemeRollbackEnabled(guildId, useMarketablePowerupPerks) {
  const obj = { guildId, location: useMarketablePowerupPerks };
  return experiment.useExperiment(obj, { autoTrackExposure: false }).rollbackEnabled;
}
