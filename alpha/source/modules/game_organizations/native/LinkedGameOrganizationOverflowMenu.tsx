// Module ID: 20962
// Function ID: 20963
// Name: LinkedGameOrganizationOverflowMenu
// Dependencies: [19, 1071, 21, 15536, 10129, 1114, 2695, 8178, 7986, 2]
// Exports: default

// Module 20962 (LinkedGameOrganizationOverflowMenu)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1114 */;
import _modDef2695 from "module_2695" /* 2695 */;
import AssetRegistryDefault from "AssetRegistry" /* 7986 */;
import IconButton2 from "IconButton" /* 8178 */;
import ContextMenu2 from "ContextMenu" /* 10129 */;
import useLinkedGameOrganizationDisplayNounDefault from "useLinkedGameOrganizationDisplayNoun" /* 15536 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const NOOP = Constants.NOOP;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkedGameOrganizationOverflowMenu.tsx");

export default function LinkedGameOrganizationOverflowMenu(guildId) {
  let intl;
  let tmp;
  const obj2 = { label: intl.formatToPlainString(_modDef2695["2PrGj3"], { displayNoun: tmp }), variant: "destructive", action: NOOP };
  tmp = useLinkedGameOrganizationDisplayNounDefault(guildId.guildId);
  const ContextMenu = ContextMenu2.ContextMenu;
  intl = intl3.intl;
  const items = [obj2];
  return <ContextMenu triggerOnTap items={items}>{function children(arg0) {
    const IconButton = IconButton2.IconButton;
    const merged = Object.assign(arg0);
    const intl = intl3.intl;
    const intl2 = intl3.intl;
    return <IconButton icon={AssetRegistryDefault} variant="tertiary" size="sm" accessibilityLabel={intl.string(intl3.t["UKOtz+"])} accessibilityHint={intl2.string(intl3.t.hd0b7t)} />;
  }}</ContextMenu>;
};
