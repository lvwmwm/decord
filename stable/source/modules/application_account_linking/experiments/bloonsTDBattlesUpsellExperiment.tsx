// Module ID: 19398
// Function ID: 19399
// Name: bloonsTDBattlesUpsellExperiment
// Dependencies: [1452, 19399, 2]

// Module 19398 (bloonsTDBattlesUpsellExperiment)
import accountLinkUpsellExperimentConfig from "accountLinkUpsellExperimentConfig" /* 19399 */;
import ApexExperiment from "ApexExperiment" /* 1452 */;
import size from "module_2" /* 2 */;

const obj = { 0: { enabled: true, orbQuantity: 100 }, 1: { enabled: true, orbQuantity: 200 } };
const obj2 = { name: "2026-11-bloons-td-battles-account-linking-upsell", kind: "user", defaultConfig: accountLinkUpsellExperimentConfig.ACCOUNT_LINK_UPSELL_EXPERIMENT_DEFAULT_CONFIG, variations: obj };
const apexExperiment = ApexExperiment.createApexExperiment(obj2);
const result = size.fileFinishedImporting("modules/application_account_linking/experiments/bloonsTDBattlesUpsellExperiment.tsx");

export const BLOONS_TD_BATTLES_UPSELL_EXPERIMENT_VARIATIONS = obj;
export const bloonsTDBattlesUpsellExperiment = apexExperiment;
