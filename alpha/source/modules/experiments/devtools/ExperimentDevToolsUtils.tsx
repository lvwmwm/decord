// Module ID: 5952
// Function ID: 5953
// Name: ExperimentDevToolsUtils
// Dependencies: [5953, 5748, 2]
// Exports: getExperimentVariantsForDevTools

// Module 5952 (ExperimentDevToolsUtils)
import ExperimentManager from "ExperimentManager" /* 5748 */;
import experiment2 from "experiment" /* 5953 */;
import size from "module_2" /* 2 */;

const obj = { id: -1, label: "Not Eligible", shortLabel: "Not Eligible", type: experiment2.Variation_Type.OVERRIDE };
const result = size.fileFinishedImporting("modules/experiments/devtools/ExperimentDevToolsUtils.tsx");

export function getExperimentVariantsForDevTools(experiment) {
  let variants;
  if (experiment.system !== ExperimentManager.ExperimentSystem.APEX) {
    variants = experiment.variants;
  } else {
    const items = [obj];
    variants = items.concat(experiment.variants);
  }
  return variants;
}
