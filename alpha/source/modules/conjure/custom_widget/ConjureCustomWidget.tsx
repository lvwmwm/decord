// Module ID: 16377
// Function ID: 16378
// Name: ConjureCustomWidget
// Dependencies: [5262, 504, 1456, 7905, 15565, 2]
// Exports: composeConjureCustomWidgetPrompt, useCanConjureCustomWidget

// Module 16377 (ConjureCustomWidget)
import ConjureUtils from "ConjureUtils" /* 7905 */;
import conjureLinkEmbeds from "conjureLinkEmbeds" /* 15565 */;
import GuildStore from "GuildStore" /* 5262 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let result = size.fileFinishedImporting("modules/conjure/custom_widget/ConjureCustomWidget.tsx");

export const CONJURE_CUSTOM_WIDGET_PROMPT_MAX_LENGTH = 2000;
export function useCanConjureCustomWidget(ConjureCustomWidgetAddOption_str, arg1) {
  _require = ConjureCustomWidgetAddOption_str;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = true;
  }
  const items = [GuildStore, ];
  const useStateFromStores = require("get initialized").useStateFromStores;
  require("get initialized");
  items[1] = require("ApexExperiment").ApexExperimentStore;
  const items1 = [ConjureCustomWidgetAddOption_str, flag];
  return useStateFromStores(items, () => {
    let result = flag;
    if (result) {
      const obj = ConjureUtils;
      result = obj.hasEligibleConjureGuild(GuildStore.getGuildsArray(), ConjureCustomWidgetAddOption_str);
    }
    return result;
  }, items1);
}
export function composeConjureCustomWidgetPrompt(trimmed) {
  const obj = conjureLinkEmbeds;
  const items = ["Build a profile widget for my Discord profile.", ...obj.conjureLinkUrls(trimmed).length > 0 ? ["Read the data from the public source below \u2014 it must be reachable without a login."] : [], "Recommend which fields the widget should show and ask me to confirm or edit them before you build.", "", trimmed];
  obj.conjureLinkUrls(trimmed).length > 0 ? ["Read the data from the public source below \u2014 it must be reachable without a login."] : [];
  return items.join("\n");
}
