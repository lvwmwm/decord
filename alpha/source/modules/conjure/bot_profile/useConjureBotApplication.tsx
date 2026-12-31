// Module ID: 16359
// Function ID: 16360
// Name: useConjureBotApplication
// Dependencies: [2174, 5791, 504, 7836, 2]
// Exports: default

// Module 16359 (useConjureBotApplication)
import ApplicationStore from "ApplicationStore" /* 2174 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/bot_profile/useConjureBotApplication.tsx");

export default function useConjureBotApplication(autoTrackExposure, _location) {
  let hasConjureGuild;
  _require = autoTrackExposure;
  const obj = require("ConjureGuildExperiment");
  const obj2 = { autoTrackExposure: autoTrackExposure.bot };
  hasConjureGuild = obj.useHasConjureGuild(_location, obj2);
  const items = [ApplicationStore];
  const items1 = [hasConjureGuild, , ];
  ({ bot: arr2[1], id: arr2[2] } = autoTrackExposure);
  const obj3 = require("get initialized");
  const stateFromStores = obj3.useStateFromStores(items, () => {
    let tmp = null;
    if (hasConjureGuild) {
      tmp = null;
      if (autoTrackExposure.bot) {
        let id = ApplicationStore.getAppIdForBotUserId(tmp2.id);
        if (id == null) {
          id = tmp2.id;
        }
        tmp = id;
      }
    }
    return tmp;
  }, items1);
  const obj4 = require("ApplicationActionCreators");
  const data = obj4.useApplication(stateFromStores).data;
  let conjureProjectId;
  if (data != null) {
    conjureProjectId = data.conjureProjectId;
  }
  let tmp4 = null;
  if (null != conjureProjectId) {
    tmp4 = data;
  }
  return tmp4;
};
