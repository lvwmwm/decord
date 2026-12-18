// Module ID: 19785
// Function ID: 19786
// Name: ConjurePerfTraceLaunchCategories
// Dependencies: [7987, 2]

// Module 19785 (ConjurePerfTraceLaunchCategories)
import ConjurePerfTraceCategorySet from "ConjurePerfTraceCategorySet" /* 7987 */;
import size from "module_2" /* 2 */;

let items;
let items1;
const LaunchCategory = { CLIENT: "client", API: "api", APPLICATION_ROUTER: "application_router", CONJURE_ROUTER: "conjure_router", APP: "app", NETWORK: "network", BROWSER_CACHE: "browser_cache", CONJURE_MARK: "conjure_mark", UNATTRIBUTED: "unattributed" };
const obj2 = {
  categories: items,
  colorSlots: items1,
  categorize(category) {
    let UNATTRIBUTED = category.category;
    if (UNATTRIBUTED == null) {
      UNATTRIBUTED = obj.UNATTRIBUTED;
    }
    return UNATTRIBUTED;
  },
  sharedTime: {
    within(name) {
      return "request.wait" === name.name;
    },
    rank(category) {
      let num = 0;
      if (category.category === obj.APP) {
        num = 1;
      }
      return num;
    }
  },
  summary: null
};
items = [, , , , , , , , ];
const obj3 = { id: LaunchCategory.CLIENT, label: "Discord client" };
items[0] = obj3;
items[1] = { id: LaunchCategory.API, label: "Discord API" };
items[2] = { id: LaunchCategory.APPLICATION_ROUTER, label: "Application router" };
items[3] = { id: LaunchCategory.CONJURE_ROUTER, label: "Conjure router" };
items[4] = { id: LaunchCategory.APP, label: "App" };
items[5] = { id: LaunchCategory.NETWORK, label: "Network" };
items[6] = { id: LaunchCategory.BROWSER_CACHE, label: "Browser cache" };
items[7] = { id: LaunchCategory.CONJURE_MARK, label: "Conjure marks" };
items[8] = { id: LaunchCategory.UNATTRIBUTED, label: "Unattributed" };
items1 = [0, 7, 2, 4, 1, 6, 3, 5, ConjurePerfTraceCategorySet.PERF_NEUTRAL_COLOR_SLOT];
const result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/ConjurePerfTraceLaunchCategories.tsx");

export { LaunchCategory };
export const LAUNCH_CATEGORY_SET = obj2;
