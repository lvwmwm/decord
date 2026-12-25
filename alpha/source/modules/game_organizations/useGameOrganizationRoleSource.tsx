// Module ID: 21100
// Function ID: 21101
// Name: useGameOrganizationRoleSource
// Dependencies: [19, 2174, 15892, 504, 12674, 12783, 21101, 12675, 2]
// Exports: default

// Module 21100 (useGameOrganizationRoleSource)
import react from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/game_organizations/useGameOrganizationRoleSource.tsx");

export default function useGameOrganizationRoleSource(arg0, tags) {
  let displayNoun;
  let gameOrganizationGameName;
  tags = tags.tags;
  let prop;
  if (tags != null) {
    prop = tags.game_organization_application_id;
  }
  let tmp2 = prop;
  const tmp3 = gameOrganizationGameName;
  let tmp5 = null;
  const useLinkedGameOrganization = prop(gameOrganizationGameName[2]).useLinkedGameOrganization;
  const tmp4 = prop(gameOrganizationGameName[2]);
  if (null != prop) {
    tmp5 = arg0;
  }
  const data = useLinkedGameOrganization(tmp5).data;
  const items = [ApplicationStore];
  const tmp2Result = tmp2(tmp3[3]);
  const stateFromStores = tmp2Result.useStateFromStores(items, () => ApplicationStore.getApplication(prop));
  const tmp7 = displayNoun(tmp3[4])(prop);
  displayNoun = displayNoun(tmp3[5])(prop).displayNoun;
  let result = null != data;
  if (result) {
    const tmp2Result3 = tmp2(tmp3[6]);
    result = tmp2Result3.isRoleFromGameOrganization(tags, data);
  }
  gameOrganizationGameName = null;
  if (result) {
    gameOrganizationGameName = null;
    if (null != stateFromStores) {
      const tmp2Result4 = tmp2(tmp3[7]);
      gameOrganizationGameName = tmp2Result4.getGameOrganizationGameName(stateFromStores, tmp7);
    }
  }
  let name = null;
  if (result) {
    name = data.name;
  }
  const items1 = [gameOrganizationGameName, name, displayNoun];
  return name.useMemo(() => {
    let tmp2 = null;
    if (null != gameOrganizationGameName) {
      tmp2 = null;
      if (null != name) {
        tmp2 = { gameName: tmp, gameOrganizationName: tmp3, displayNoun };
        const obj = { gameName: tmp, gameOrganizationName: tmp3, displayNoun };
      }
    }
    return tmp2;
  }, items1);
};
