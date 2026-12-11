// Module ID: 12353
// Function ID: 12354
// Name: useGameOrganizationJoinOutcome
// Dependencies: [32, 19, 5113, 11567, 1113, 2685, 12340, 12341, 12190, 504, 12191, 9007, 2]
// Exports: default

// Module 12353 (useGameOrganizationJoinOutcome)
import transitionToGuild from "transitionToGuild" /* 9007 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5113 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11567 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let metroImportAll;
let metroImportDefault;
let metroRequire;
({ GameOrganizationInviteAcceptFailureReason: metroRequire, GameOrganizationInviteAcceptStatus: metroImportDefault, GameOrganizationLinkedGuildJoinStatus: metroImportAll } = GameOrganizationInviteConstants);
const GameOrganizationJoinOutcomeRowStatus = { SUCCESS: "SUCCESS", PENDING: "PENDING", ERROR: "ERROR" };
const result = size.fileFinishedImporting("modules/game_organization_invites/useGameOrganizationJoinOutcome.tsx");

export default function useGameOrganizationJoinOutcome(arg0, guildJoinStatus, action) {
  let Y9O92D;
  let closure_3;
  let failureReason;
  let first;
  let flag;
  let formatToPlainString;
  let formatToPlainStringResult;
  let guildId;
  let intl;
  let intl10;
  let intl12;
  let intl14;
  let intl15;
  let intl16;
  let intl17;
  let intl18;
  let intl19;
  let intl2;
  let intl20;
  let intl21;
  let intl22;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl8;
  let intl9;
  let obj14;
  let obj15;
  let obj17;
  let obj18;
  let obj22;
  let obj23;
  let obj25;
  let obj26;
  let obj28;
  let obj30;
  let obj7;
  let stateFromStores;
  _require = action;
  let tmp = guildId;
  let tmp2 = stateFromStores;
  const tmp3 = guildId(stateFromStores[6])(arg0);
  let id;
  const tmp4 = guildId(stateFromStores[7]);
  if (tmp3 != null) {
    id = tmp3.application.id;
  }
  let id1;
  const tmp4Result = tmp4(id);
  const tmpResult = tmp(tmp2[8]);
  if (tmp3 != null) {
    id1 = tmp3.application.id;
  }
  guildId = undefined;
  const tmpResultResult = tmpResult(id1);
  if (tmp3 != null) {
    guildId = tmp3.guildId;
  }
  let obj = require("get initialized");
  const items = [GuildStore];
  stateFromStores = obj.useStateFromStores(items, () => {
    const tmp2 = null != guildId && null != GuildStore.getGuild(tmp);
    return tmp2;
  });
  [first, _slicedToArray] = flag.useState(false);
  let guildJoinStatus1;
  const obj2 = flag;
  if (guildJoinStatus != null) {
    guildJoinStatus1 = guildJoinStatus.guildJoinStatus;
  }
  if (guildJoinStatus1 == null) {
    guildJoinStatus1 = null;
  }
  let ALREADY_MEMBER = guildJoinStatus1;
  if (stateFromStores) {
    if (null == guildJoinStatus1) {
      ALREADY_MEMBER = constants3.ALREADY_MEMBER;
    } else {
      ALREADY_MEMBER = guildJoinStatus1;
    }
  }
  let tmp18 = null != guildJoinStatus && !stateFromStores && !first;
  if (tmp18) {
    flag = false;
    if (guildJoinStatus.joinStatus === constants2.JOINED) {
      if (constants3.NEW_MEMBER !== ALREADY_MEMBER) {
        if (constants3.ALREADY_MEMBER !== ALREADY_MEMBER) {
          flag = false;
        }
      }
      flag = true;
    }
    tmp18 = flag;
  }
  flag = tmp18;
  const items1 = [tmp18];
  const effect = obj2.useEffect(() => {
    let closure_0;
    if (flag) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => closure_1_3(true), 5000);
      return () => clearTimeout(closure_0);
    }
  }, items1);
  let tmp22 = null;
  if (null != guildJoinStatus) {
    let tmp27;
    let obj29;
    const obj3 = { guildJoinStatus: ALREADY_MEMBER };
    const merged = Object.assign(guildJoinStatus);
    const displayNoun = tmp4Result.displayNoun;
    let str;
    if (tmp3 != null) {
      str = tmp3.organization.name;
    }
    if (str == null) {
      str = "";
    }
    let str2;
    if (tmp3 != null) {
      str2 = tmp3.linkedGuild.name;
    }
    if (str2 == null) {
      str2 = "";
    }
    let str3 = "";
    if (null != tmp3) {
      const tmp11Result = require("getGameOrganizationGameDisplay");
      str3 = tmp11Result.getGameOrganizationGameName(tmp3.application, tmpResultResult);
    }
    const character = guildJoinStatus.character;
    let name;
    if (character != null) {
      name = character.name;
    }
    if (name == null) {
      name = null;
    }
    if (stateFromStores) {
      tmp27 = function handleGoToServer() {
        let tmp2 = null != guildId;
        const tmp = guildId;
        if (tmp2) {
          tmp2 = stateFromStores;
        }
        if (tmp2) {
          action();
          const obj = transitionToGuild;
          obj.transitionToGuild(tmp);
        }
      };
    } else {
      tmp27 = null;
    }
    ({ failureReason, guildJoinStatus } = obj3);
    if (obj3.joinStatus === constants2.JOINED) {
      let obj4 = { text: intl8.string(require("intl").t.i4jeWR), action };
      intl8 = tmp11(tmp2[4]).intl;
      let tmp32 = obj4;
      if (null != tmp27) {
        const obj5 = { text: intl9.string(tmp(tmp2[5]).H1wMHV), action: tmp27 };
        intl9 = tmp11(tmp2[4]).intl;
        tmp32 = obj5;
      }
      const obj6 = { key: "organization", status: obj.SUCCESS, title: intl10.formatToPlainString(tmp(tmp2[5]).qJafqt, obj7), subtitle: formatToPlainStringResult };
      intl10 = tmp11(tmp2[4]).intl;
      formatToPlainStringResult = null;
      obj7 = { orgName: str, displayNoun };
      if (null != name) {
        const intl11 = tmp11(tmp2[4]).intl;
        const obj8 = { characterName: name };
        formatToPlainStringResult = intl11.formatToPlainString(tmp(tmp2[5]).mvLVyz, obj8);
      }
      const obj9 = { title: intl12.string(tmp(tmp2[5]).i3axsB), rows: null, cta: null };
      intl12 = tmp11(tmp2[4]).intl;
      const items2 = [obj6, ];
      const intl13 = tmp11(tmp2[4]).intl;
      const obj10 = { guildName: str2 };
      const formatToPlainStringResult1 = intl13.formatToPlainString(tmp(tmp2[5]).YoJwLe, obj10);
      if (constants3.NEW_MEMBER !== guildJoinStatus) {
        let obj13;
        if (constants3.ALREADY_MEMBER !== guildJoinStatus) {
          if (constants3.PENDING_VERIFICATION === guildJoinStatus) {
            const obj11 = { key: "server", status: obj.PENDING, title: formatToPlainStringResult1, subtitle: intl15.string(tmp(tmp2[5]).MgcCQT) };
            intl15 = tmp11(tmp2[4]).intl;
            obj13 = obj11;
          } else if (constants3.APPLICATION === guildJoinStatus) {
            const obj12 = { key: "server", status: obj.PENDING, title: formatToPlainStringResult1, subtitle: intl14.string(tmp(tmp2[5])["mZ/VKS"]) };
            intl14 = tmp11(tmp2[4]).intl;
            obj13 = obj12;
          } else {
            const FAILED = tmp36.FAILED;
            obj13 = { key: "server", status: obj.ERROR, title: intl21.formatToPlainString(tmp(tmp2[5])["4XMetY"], obj14), subtitle: intl22.formatToPlainString(tmp(tmp2[5]).FQoZBu, obj15) };
            intl21 = tmp11(tmp2[4]).intl;
            obj14 = { guildName: str2 };
            intl22 = tmp11(tmp2[4]).intl;
            obj15 = { guildName: str2 };
          }
        }
        items2[1] = obj13;
        obj9.rows = items2;
        let flag2 = false;
        if (constants2.JOINED === constants2.JOINED) {
          if (constants3.NEW_MEMBER !== guildJoinStatus) {
            if (constants3.ALREADY_MEMBER !== guildJoinStatus) {
              flag2 = false;
            }
          }
          flag2 = true;
        }
        if (flag2) {
          obj4 = tmp32;
        }
        obj9.cta = obj4;
        obj29 = obj9;
      }
      const obj16 = { key: "server", status: obj.SUCCESS, title: intl16.formatToPlainString(tmp(tmp2[5])["Y2DU/l"], obj17), subtitle: intl17.formatToPlainString(tmp(tmp2[5])["316Vsz"], obj18) };
      intl16 = tmp11(tmp2[4]).intl;
      obj17 = { guildName: str2 };
      intl17 = tmp11(tmp2[4]).intl;
      obj13 = obj16;
      obj18 = { displayNoun };
    } else {
      const obj19 = { text: intl18.string(require("intl").t.cpT0Cq), action };
      intl18 = tmp11(tmp2[4]).intl;
      let tmp29 = obj19;
      if (null != tmp27) {
        const obj20 = { text: intl.string(tmp(tmp2[5]).H1wMHV), action: tmp27 };
        intl = tmp11(tmp2[4]).intl;
        tmp29 = obj20;
      }
      if (constants.ALREADY_JOINED === failureReason) {
        const obj21 = { title: intl6.formatToPlainString(tmp(tmp2[5])["1PMPYk"], obj22), subtitle: formatToPlainString(Y9O92D, obj23), cta: tmp29 };
        intl6 = tmp11(tmp2[4]).intl;
        obj22 = { displayNoun };
        const intl7 = tmp11(tmp2[4]).intl;
        formatToPlainString = intl7.formatToPlainString;
        if (null != tmp27) {
          Y9O92D = tmp(tmp2[5]).Y9O92D;
        } else {
          Y9O92D = tmp(tmp2[5])["6jk81f"];
        }
        obj29 = obj21;
        obj23 = { displayNoun, guildName: str2 };
      } else if (constants.IN_ANOTHER_ORGANIZATION === failureReason) {
        const obj24 = { title: intl4.formatToPlainString(tmp(tmp2[5]).vSlR1j, obj25), subtitle: intl5.formatToPlainString(tmp(tmp2[5]).kvDHqp, obj26), cta: obj19 };
        intl4 = tmp11(tmp2[4]).intl;
        obj25 = { displayNoun };
        intl5 = tmp11(tmp2[4]).intl;
        obj29 = obj24;
        obj26 = { displayNoun, gameName: str3 };
      } else if (constants.GUILD_FULL === failureReason) {
        const obj27 = { title: intl2.formatToPlainString(tmp(tmp2[5])["/7Gy4g"], obj28), subtitle: intl3.string(tmp(tmp2[5])["8TGo9L"]), cta: obj19 };
        intl2 = tmp11(tmp2[4]).intl;
        obj28 = { displayNoun };
        intl3 = tmp11(tmp2[4]).intl;
        obj29 = obj27;
      } else {
        const OTHER = tmp30.OTHER;
        obj29 = { title: intl19.string(tmp(tmp2[5]).sXbaMb), subtitle: intl20.formatToPlainString(tmp(tmp2[5]).OGYgMi, obj30), cta: obj19 };
        intl19 = tmp11(tmp2[4]).intl;
        intl20 = tmp11(tmp2[4]).intl;
        obj30 = { displayNoun };
      }
    }
    const obj31 = { isWaitingForGuild: tmp18 };
    const merged1 = Object.assign(obj29);
    tmp22 = obj31;
  }
  return tmp22;
};
export { GameOrganizationJoinOutcomeRowStatus };
