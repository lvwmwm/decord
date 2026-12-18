// Module ID: 20794
// Function ID: 20795
// Name: LinkedGameOrganizationExperiment
// Dependencies: [1455, 2]
// Exports: getLinkedGameOrganizationExperimentEnabled, useLinkedGameOrganizationExperimentEnabled

// Module 20794 (LinkedGameOrganizationExperiment)
import ApexExperiment from "ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

let obj2;
let obj = { kind: "guild", name: "2026-09-linked-guilds", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { enabled: true };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/game_organizations/LinkedGameOrganizationExperiment.tsx");

export const LinkedGameOrganizationExperiment = apexExperiment;
export function useLinkedGameOrganizationExperimentEnabled(id, GuildSettingsModalLanding) {
  let str = id;
  const useConfig = apexExperiment.useConfig;
  if (id == null) {
    str = "";
  }
  const obj = { guildId: str, location: GuildSettingsModalLanding };
  return useConfig(obj).enabled;
}
export function getLinkedGameOrganizationExperimentEnabled(guildId, location) {
  const obj = { guildId, location };
  return apexExperiment.getConfig(obj).enabled;
}
