// Module ID: 8373
// Function ID: 8374
// Name: GameInvitesListViewExperiment
// Dependencies: [1455, 2]
// Exports: getGameInvitesListViewEnabled, useGameInvitesListViewEnabled

// Module 8373 (GameInvitesListViewExperiment)
import ApexExperiment from "ApexExperiment" /* 1455 */;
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
