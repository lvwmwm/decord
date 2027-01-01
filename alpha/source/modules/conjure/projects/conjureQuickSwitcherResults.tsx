// Module ID: 9239
// Function ID: 9240
// Name: conjureQuickSwitcherResults
// Dependencies: [6271, 5262, 5552, 6796, 5554, 5791, 2]
// Exports: createAutocompleterResultForConjureProjectId, createConjureProjectNavigationResult, getSearchableConjureProjects, isAccessibleConjureQuickSwitcherProject

// Module 9239 (conjureQuickSwitcherResults)
import ConjureProjectStore2 from "ConjureProjectStore" /* 5552 */;
import conjureServerProject from "conjureServerProject" /* 5554 */;
import InAppNavigationRecord2 from "InAppNavigationRecord" /* 6271 */;
import autocompleter_AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6796 */;
import GuildStore from "GuildStore" /* 5262 */;
import size from "module_2" /* 2 */;

const ConjureProjectStore = ConjureProjectStore2;

const InAppNavigationRecord = InAppNavigationRecord2.InAppNavigationRecord;
const canPublishProject = ConjureProjectStore2.canPublishProject;
const AutocompleterResultTypes = autocompleter_AutocompleterConstants.AutocompleterResultTypes;
let result = size.fileFinishedImporting("modules/conjure/projects/conjureQuickSwitcherResults.tsx");

export function isAccessibleConjureQuickSwitcherProject(id) {
  if (null != id) {
    if (!ConjureProjectStore.isProjectDeleting(id.id)) {
      if (canPublishProject(id)) {
        const obj = conjureServerProject;
        const result = obj.conjureServerProjectGuildId(id);
        let tmp5 = null == result;
        const tmp2 = require;
        if (!tmp5) {
          let result1 = null != GuildStore.getGuild(result);
          if (result1) {
            const tmp2Result = tmp2(5791);
            result1 = tmp2Result.isConjureGuildEnabledWithoutExposure(result, "QuickSwitcher");
          }
          tmp5 = result1;
        }
        return tmp5;
      }
    }
  }
  return false;
}
export function getSearchableConjureProjects() {
  return [];
}
export function createConjureProjectNavigationResult(id) {
  let fromConjureProject;
  let name;
  let obj2;
  let num = arg1;
  if (arg1 === undefined) {
    num = 0;
  }
  const obj = { type: AutocompleterResultTypes.IN_APP_NAVIGATION, record: fromConjureProject(id, obj2.conjureProjectRoute(id.id), id.name), score: num, comparator: null, sortable: name.toLocaleLowerCase() };
  fromConjureProject = InAppNavigationRecord.fromConjureProject;
  id = id.id;
  ({ name: obj.comparator, name } = id);
  obj2 = conjureServerProject;
  return obj;
}
export function createAutocompleterResultForConjureProjectId(id) {
  return null;
}
