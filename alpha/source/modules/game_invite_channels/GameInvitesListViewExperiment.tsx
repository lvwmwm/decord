// Module ID: 8462
// Function ID: 8463
// Name: GameInvitesListViewExperiment
// Dependencies: [1456, 2]
// Exports: getGameInvitesListViewEnabled, useGameInvitesListViewEnabled

// Module 8462 (GameInvitesListViewExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

let obj2;
const obj = { kind: "user", name: "2026-12-game-invites-channels-list-view", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { enabled: true };
let closure_0 = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/game_invite_channels/GameInvitesListViewExperiment.tsx");

export function useGameInvitesListViewEnabled() {
  const enabled = closure_0.useConfig({ location: "GameInvitesListView" }).enabled;
  return false;
}
export function getGameInvitesListViewEnabled() {
  return false;
}
