// Module ID: 21213
// Function ID: 21214
// Name: LinkGameOrganizationChannelActionSheet
// Dependencies: [19, 5340, 1392, 21198, 21, 1637, 504, 6023, 7877, 7818, 7162, 7112, 5835, 7115, 21214, 1114, 2771, 7035, 6971, 2]
// Exports: default

// Module 21213 (LinkGameOrganizationChannelActionSheet)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import TextIcon from "TextIcon" /* 6971 */;
import TableRowIcon2 from "TableRowIcon" /* 7035 */;
import TableRadioRow2 from "TableRadioRow" /* 7115 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21198 */;
import react from "react" /* 19 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import UserStore from "UserStore" /* 1392 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
let closure_5 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_CHANNEL_ACTION_SHEET_KEY;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationChannelActionSheet.tsx");

export default function LinkGameOrganizationChannelActionSheet(selectedValue) {
  let BottomSheetScrollView;
  let TableRadioGroup;
  let canCreateNewChannel;
  let channels;
  let intl;
  let items2;
  let lobbyName;
  let obj3;
  let obj4;
  let stringResult;
  let tmp5;
  ({ lobbyName, channels } = selectedValue);
  selectedValue = selectedValue.selectedValue;
  ({ canCreateNewChannel, onSelect: dependencyMap } = selectedValue);
  let closure_3;
  const bottom = selectedValue(1637)().bottom;
  let obj = channels(504);
  let items = [UserStore, closure_3];
  const items1 = [channels];
  closure_3 = obj.useStateFromStoresObject(items, () => Object.fromEntries(channels.map((id) => {
    const items = [id.id, ];
    const obj = channels(closure_1_2[7]);
    items[1] = obj.computeChannelName(id, closure_1_4, closure_1_3);
    return items;
  })), items1);
  let obj2 = { scrollable: true, header: closure_6(channels(7818).BottomSheetTitleHeader, { title: lobbyName }), children: closure_6(BottomSheetScrollView, obj3) };
  const ActionSheet = channels(7877).ActionSheet;
  obj3 = { contentContainerStyle: { paddingBottom: bottom }, children: tmp5(TableRadioGroup, obj4) };
  BottomSheetScrollView = channels(7162).BottomSheetScrollView;
  obj4 = {
    defaultValue: selectedValue,
    accessibilityLabel: lobbyName,
    onChange: function handleChange(arg0) {
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet(closure_5);
      if (arg0 !== selectedValue) {
        dependencyMap(arg0);
      }
    },
    hasIcons: true,
    children: items2
  };
  TableRadioGroup = channels(7112).TableRadioGroup;
  const obj5 = { value: channels(21214).NEW_CHANNEL_OPTION_VALUE, label: intl.string(selectedValue(2771)["1GilEt"]), subLabel: stringResult, disabled: !canCreateNewChannel };
  let TableRadioRow = channels(7115).TableRadioRow;
  intl = channels(1114).intl;
  stringResult = undefined;
  const tmp = selectedValue;
  const tmp3 = channels;
  tmp5 = closure_7;
  if (!canCreateNewChannel) {
    const intl2 = tmp3(1114).intl;
    stringResult = intl2.string(tmp(2771).I53Adw);
  }
  items2 = [
    closure_6(TableRadioRow, obj5),
    channels.map((id) => {
      let TableRowIcon;
      let obj2;
      const obj = { value: id.id, label: closure_3[id.id], icon: metroRequire(TableRowIcon, obj2) };
      const TableRadioRow = TableRadioRow2.TableRadioRow;
      obj2 = { IconComponent: TextIcon.TextIcon };
      TableRowIcon = TableRowIcon2.TableRowIcon;
      return metroRequire(TableRadioRow, obj, id.id);
    })
  ];
  return closure_6(ActionSheet, obj2);
};
