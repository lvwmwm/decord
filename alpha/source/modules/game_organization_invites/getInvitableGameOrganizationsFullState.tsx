// Module ID: 12159
// Function ID: 12160
// Name: getInvitableGameOrganizationsFullState
// Dependencies: [32, 11567, 11575, 1113, 2685, 2]
// Exports: default, getGameOrganizationFullSubLabel, getInvitableGameOrganizationsFullSubLabel

// Module 12159 (getInvitableGameOrganizationsFullState)
import intl3 from "intl" /* 1113 */;
import _modDef2685 from "module_2685" /* 2685 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11567 */;
import isGameOrganizationFullDefault from "isGameOrganizationFull" /* 11575 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

const constants = GameOrganizationInviteConstants.GameOrganizationDisplayNouns;
let closure_5 = { kind: "available" };
let closure_6 = { kind: "all_full" };
const result = size.fileFinishedImporting("modules/game_organization_invites/getInvitableGameOrganizationsFullState.tsx");

export default function getInvitableGameOrganizationsFullState(arr) {
  if (null != arr) {
    let tmp;
    if (0 !== arr.length) {
      if (arr.every((organization) => isGameOrganizationFullDefault(organization.organization))) {
        let tmp2;
        if (1 === arr.length) {
          tmp2 = { kind: "single_full", organization: _slicedToArray(arr, 1)[0].organization };
          const obj = { kind: "single_full", organization: _slicedToArray(arr, 1)[0].organization };
        } else {
          tmp2 = closure_6;
        }
        tmp = tmp2;
      } else {
        tmp = closure_5;
      }
    }
    return tmp;
  }
  tmp = closure_5;
};
export function getGameOrganizationFullSubLabel(data, arg1) {
  let displayNoun = arg1;
  const orgName = data.name;
  if (arg1 === undefined) {
    displayNoun = constants.GUILD;
  }
  const intl = intl3.intl;
  return intl.formatToPlainString(_modDef2685.xuM052, { orgName, displayNoun });
}
export function getInvitableGameOrganizationsFullSubLabel(kind, stateFromStores) {
  kind = kind.kind;
  if ("available" !== kind) {
    if ("single_full" === kind) {
      const organization = kind.organization;
      const value = stateFromStores.get(kind.organization.applicationId);
      let displayNoun;
      if (value != null) {
        displayNoun = value.displayNoun;
      }
      const name = organization.name;
      if (displayNoun === undefined) {
        displayNoun = constants.GUILD;
      }
      const intl2 = intl3.intl;
      const obj = { orgName: name, displayNoun };
      return intl2.formatToPlainString(_modDef2685.xuM052, obj);
    } else if ("all_full" === kind) {
      const intl = intl3.intl;
      return intl.string(_modDef2685.bY80Jh);
    }
  }
}
