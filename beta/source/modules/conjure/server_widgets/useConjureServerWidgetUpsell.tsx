// Module ID: 15765
// Function ID: 15766
// Name: useConjureServerWidgetUpsell
// Dependencies: [32, 19, 5057, 15766, 510, 15767, 15773, 504, 7616, 5573, 11814, 14985, 2]
// Exports: useConjureServerWidgetUpsellDetails, useConjureServerWidgetUpsellOffer

// Module 15765 (useConjureServerWidgetUpsell)
import Storage3 from "Storage" /* 510 */;
import useConjureServerWidgetOffersDefault from "useConjureServerWidgetOffers" /* 15767 */;
import useIsWidgetLimitReachedDefault from "useIsWidgetLimitReached" /* 15773 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5057 */;
import ConjureServerWidgetStore from "ConjureServerWidgetStore" /* 15766 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

const conjureServerWidgetUpsellDismissals = "conjureServerWidgetUpsellDismissals";
let result = size.fileFinishedImporting("modules/conjure/server_widgets/useConjureServerWidgetUpsell.tsx");

export function useConjureServerWidgetUpsellOffer(userId) {
  let first;
  let guildId;
  let closure_0 = userId;
  const arr = useConjureServerWidgetOffersDefault();
  let tmp = useIsWidgetLimitReachedDefault();
  const tmp2 = guildId(react.useState(() => {
    const Storage = Storage3.Storage;
    const value = Storage.get(conjureServerWidgetUpsellDismissals);
    let items;
    const tmp = userId;
    if (value != null) {
      items = value[tmp];
    }
    if (items == null) {
      items = [];
    }
    return items;
  }), 2);
  [importDefault, dependencyMap] = tmp2;
  const found = arr.find((guildId) => !importDefault.includes(guildId.guildId));
  guildId = undefined;
  if (found != null) {
    guildId = found.guildId;
  }
  if (found != null) {
    first = found.widgets[0];
  }
  let items = [userId, guildId];
  let tmp7 = null;
  if (!tmp) {
    tmp7 = null;
    if (null != guildId) {
      tmp7 = null;
      if (null != first) {
        let obj = { guildId, widget: first, dismiss: tmp6 };
        tmp7 = obj;
      }
    }
  }
  return tmp7;
}
export function useConjureServerWidgetUpsellDetails(userId, widget, guildId) {
  let closure_2;
  let tmp11;
  _require = guildId;
  const applicationId = widget.applicationId;
  let obj = require("get initialized");
  const items = [GuildStore];
  const stateFromStores = obj.useStateFromStores(items, () => GuildStore.getGuild(guildId));
  const obj2 = require("useGetOrFetchApplications");
  const getOrFetchApplication = obj2.useGetOrFetchApplication(applicationId);
  const items1 = [ConjureServerWidgetStore];
  const items2 = [applicationId];
  const obj3 = require("get initialized");
  const stateFromStores1 = obj3.useStateFromStores(items1, () => {
    const project = ConjureServerWidgetStore.getProject(applicationId);
    let owner_user_id;
    if (project != null) {
      owner_user_id = project.owner_user_id;
    }
    return owner_user_id;
  }, items2);
  let tmp6;
  const obj4 = require("ConjureGuildExperiment");
  const obj5 = { guildId, location: "ConjureServerWidgetUpsell" };
  const tmp = _require;
  if (obj4.useIsConjureGuildEnabled(obj5)) {
    tmp6 = stateFromStores1;
  }
  const tmpResult = tmp(11814);
  const messageAuthorUser = tmpResult.useMessageAuthorUser(tmp6);
  const tmp8 = applicationId(14985)(userId, applicationId);
  dependencyMap = tmp8;
  [][0] = tmp8;
  let tmp10 = null;
  if (null != stateFromStores) {
    tmp10 = null;
    if (null != getOrFetchApplication) {
      const obj6 = { guild: stateFromStores, application: getOrFetchApplication, creator: tmp11, rendererProps: tmp9 };
      tmp11 = null;
      if (null != tmp6) {
        tmp11 = messageAuthorUser;
      }
      tmp10 = obj6;
    }
  }
  return tmp10;
}
