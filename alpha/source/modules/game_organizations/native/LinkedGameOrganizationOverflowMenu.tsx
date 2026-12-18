// Module ID: 21060
// Function ID: 21061
// Name: LinkedGameOrganizationOverflowMenu
// Dependencies: [5, 19, 21, 15696, 10159, 1114, 2706, 5781, 15695, 21048, 8201, 8016, 2]
// Exports: default

// Module 21060 (LinkedGameOrganizationOverflowMenu)
import Fragment from "Fragment" /* 21 */;
import _modDef2706 from "module_2706" /* 2706 */;
import useLinkedGameOrganizationDisplayNounDefault from "useLinkedGameOrganizationDisplayNoun" /* 15696 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c4, c5, dependencyMap, displayNoun, importDefault;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkedGameOrganizationOverflowMenu.tsx");

export default function LinkedGameOrganizationOverflowMenu(gameOrganization) {
  let _undefined;
  let _undefined2;
  let c1;
  let c2;
  let intl;
  gameOrganization = gameOrganization.gameOrganization;
  importDefault = undefined;
  dependencyMap = undefined;
  const tmp = useLinkedGameOrganizationDisplayNounDefault(gameOrganization.guildId);
  _require = tmp;
  ({ id: c1, applicationId: c2 } = gameOrganization);
  let obj2 = {
    label: intl.formatToPlainString(_modDef2706["2PrGj3"], { displayNoun: tmp }),
    variant: "destructive",
    action: function handleUnlink() {
      let closure_0;
      let intl2;
      let obj3;
      const intl = displayNoun(c2[5]).intl;
      let obj = { displayNoun };
      const formatToPlainStringResult = intl.formatToPlainString(_undefined(c2[6])["4VXCFe"], obj);
      const tmp2 = displayNoun(c2[7]);
      let obj2 = {
        key: "unlink-game-organization",
        title: formatToPlainStringResult,
        content: intl2.formatToPlainString(_undefined(c2[6])["V6/xW+"], obj3),
        confirmText: formatToPlainStringResult,
        onConfirm() {
          return closure_0(...arguments);
        }
      };
      const showConfirmModal = tmp2.showConfirmModal;
      intl2 = displayNoun(c2[5]).intl;
      obj3 = { displayNoun };
      displayNoun = _asyncToGenerator(async (arg0, value) => {
        let applicationId;
        let obj3;
        if (c5 === 2) {
          c5 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "JSON", done: null };
          }
        } else {
          let c3;
          try {
            let error;
            c5 = 2;
            if (0 === c4) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c5 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                const gameOrganizationId = tmp;
                error = tmp4;
                c3 = 1;
                const obj5 = { gameOrganizationId, applicationId };
                c4 = 2;
                c5 = 1;
                const obj6 = { value: obj3.unlinkGameOrganization(obj5), done: false };
                obj3 = error(_undefined2[8]);
                return obj6;
              }
            } else {
              if (1 === c4) {
                c3 = 0;
                error = applicationId;
                const obj7 = { error };
                _undefined(_undefined2[9])(obj7);
              } else if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                c5 = 3;
                const obj = { value, done: true };
                return obj;
              } else {
                c3 = 0;
              }
              c5 = 3;
              return { value: "JSON", done: null };
            }
          } catch (tmp17) {
            applicationId = tmp17;
            if (0 === c3) {
              c5 = 3;
              throw tmp17;
            } else {
              c4 = 1;
            }
          }
        }
      });
      showConfirmModal(obj2);
    }
  };
  const ContextMenu = require("ContextMenu").ContextMenu;
  intl = require("intl").intl;
  const items = [obj2];
  return <ContextMenu triggerOnTap items={items}>{function children(arg0) {
    const IconButton = displayNoun(c2[10]).IconButton;
    const merged = Object.assign(arg0);
    const intl = displayNoun(c2[5]).intl;
    const intl2 = displayNoun(c2[5]).intl;
    return <IconButton icon={c1(c2[11])} variant="tertiary" size="sm" accessibilityLabel={intl.string(displayNoun(c2[5]).t["UKOtz+"])} accessibilityHint={intl2.string(displayNoun(c2[5]).t.hd0b7t)} />;
  }}</ContextMenu>;
};
