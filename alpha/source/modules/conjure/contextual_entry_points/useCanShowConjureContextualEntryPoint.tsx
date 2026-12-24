// Module ID: 16213
// Function ID: 16214
// Name: useCanShowConjureContextualEntryPoint
// Dependencies: [5790, 2]
// Exports: default

// Module 16213 (useCanShowConjureContextualEntryPoint)
import ConjureGuildExperiment from "ConjureGuildExperiment" /* 5790 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/contextual_entry_points/useCanShowConjureContextualEntryPoint.tsx");

export default function useCanShowConjureContextualEntryPoint(guildId, location) {
  let flag = arg2;
  if (arg2 === undefined) {
    flag = true;
  }
  const useIsConjureGuildEnabled = ConjureGuildExperiment.useIsConjureGuildEnabled;
  ConjureGuildExperiment;
  const obj = { guildId, location };
  const isConjureGuildEnabled = useIsConjureGuildEnabled(obj);
  const tmpResult = ConjureGuildExperiment;
  let hasConjureGuild = tmpResult.useHasConjureGuild(location, { autoTrackExposure: false });
  if (flag) {
    if (null != guildId) {
      hasConjureGuild = isConjureGuildEnabled;
    }
    flag = hasConjureGuild;
  }
  return flag;
};
