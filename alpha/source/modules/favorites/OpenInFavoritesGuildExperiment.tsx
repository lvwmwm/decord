// Module ID: 5965
// Function ID: 5966
// Name: OpenInFavoritesGuildExperiment
// Dependencies: [1456, 2]

// Module 5965 (OpenInFavoritesGuildExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

let obj2;
const obj = { kind: "user", name: "2026-10-open-in-favorites-guild", defaultConfig: { openInFavoritesGuild: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { openInFavoritesGuild: true };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/favorites/OpenInFavoritesGuildExperiment.tsx");

export default apexExperiment;
