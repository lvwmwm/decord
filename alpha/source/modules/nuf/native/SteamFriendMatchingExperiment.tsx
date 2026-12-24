// Module ID: 15714
// Function ID: 15715
// Name: SteamFriendMatchingExperiment
// Dependencies: [1456, 6052, 2]
// Exports: isSteamFriendMatchingEnabled

// Module 15714 (SteamFriendMatchingExperiment)
import AgeVerificationUtils from "AgeVerificationUtils" /* 6052 */;
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-12-steam-friend-matching", kind: "user", defaultConfig: { enabled: false, selectionStyle: "individual" }, variations: { 0: { enabled: false, selectionStyle: "individual" }, 1: { enabled: true, selectionStyle: "individual" }, 2: { enabled: true, selectionStyle: "batch" } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/nuf/native/SteamFriendMatchingExperiment.tsx");

export default apexExperiment;
export function isSteamFriendMatchingEnabled() {
  let enabled = apexExperiment.getConfig({ location: "mobile_nuf_steam_contact_sync" }).enabled;
  if (enabled) {
    const obj = AgeVerificationUtils;
    enabled = !obj.isVerifiedTeen();
  }
  return enabled;
}
