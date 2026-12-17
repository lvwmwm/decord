// Module ID: 12810
// Function ID: 12811
// Name: FamilyCenterDataConfirmation
// Dependencies: [19, 21, 5845, 5846, 7033, 6942, 8493, 1114, 2892, 12811, 6045, 10889, 6898, 12813, 8171, 12815, 11280, 6064, 12816, 10839, 7026, 2]
// Exports: default

// Module 12810 (FamilyCenterDataConfirmation)
import intl37 from "intl" /* 1114 */;
import _modDef2892 from "module_2892" /* 2892 */;
import Stack_Stack from "Stack/Stack" /* 5845 */;
import Text_Text from "Text/Text" /* 5846 */;
import UserPlusIcon from "UserPlusIcon" /* 6045 */;
import ClockIcon from "ClockIcon" /* 6064 */;
import ForumIcon from "ForumIcon" /* 6898 */;
import TableRow2 from "TableRow" /* 6942 */;
import XSmallIcon from "XSmallIcon" /* 7026 */;
import TableRowGroup2 from "TableRowGroup" /* 7033 */;
import CreditCardIcon from "CreditCardIcon" /* 8171 */;
import useSubscriptionParentalConsentEnabledDefault from "useSubscriptionParentalConsentEnabled" /* 8493 */;
import SettingsIcon from "SettingsIcon" /* 10839 */;
import ServerIcon from "ServerIcon" /* 10889 */;
import FlagIcon from "FlagIcon" /* 11280 */;
import useAgeSpecificText12 from "useAgeSpecificText" /* 12811 */;
import PhoneIcon from "PhoneIcon" /* 12813 */;
import GiftIcon from "GiftIcon" /* 12815 */;
import PiggyBankIcon from "PiggyBankIcon" /* 12816 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let header;

let c3;
let closure_4;
function RowGroup(rows) {
  let items;
  rows = rows.rows;
  const title = rows.title;
  let obj = { spacing: 8, children: items };
  const Stack = Stack_Stack.Stack;
  items = [_false(Text_Text.Text, { accessibilityRole: "header", variant: "body-sm/semibold", color: "text-muted", children: title }), ];
  const obj2 = {
    hasIcons: true,
    children: rows.map((header) => {
      let Icon;
      let IconComponent;
      let description;
      let negative;
      let str;
      header = header.header;
      ({ description, IconComponent, negative } = header);
      const obj = { label: header, subLabel: description, icon: closure_1_3(Icon, { variant: str, IconComponent }) };
      const TableRow = TableRow2.TableRow;
      str = "default";
      Icon = TableRow2.TableRow.Icon;
      if (true === negative) {
        str = "text-status-dnd";
      }
      return closure_1_3(TableRow, obj, header);
    })
  };
  const TableRowGroup = TableRowGroup2.TableRowGroup;
  items[1] = _false(TableRowGroup, obj2);
  return React3(Stack, obj);
}
({ jsx: c3, jsxs: closure_4 } = Fragment);
const result = size.fileFinishedImporting("modules/parent_tools/native/FamilyCenterDataConfirmation.tsx");

export default function FamilyCenterDataConfirmation() {
  let intl26;
  let intl27;
  let intl28;
  let intl29;
  let intl30;
  let intl31;
  let intl32;
  let intl33;
  let intl34;
  let intl35;
  let intl36;
  let items2;
  let items3;
  const tmp3 = useSubscriptionParentalConsentEnabledDefault();
  const intl = intl37.intl;
  const stringResult = intl.string(_modDef2892.CI1Env);
  const intl2 = intl37.intl;
  const stringResult1 = intl2.string(_modDef2892["ksze+o"]);
  const intl3 = intl37.intl;
  const stringResult2 = intl3.string(_modDef2892["n73g+V"]);
  const useAgeSpecificText = useAgeSpecificText12.useAgeSpecificText;
  useAgeSpecificText12;
  const intl4 = intl37.intl;
  const stringResult3 = intl4.string(_modDef2892["5x3taM"]);
  const intl5 = intl37.intl;
  const ageSpecificText = useAgeSpecificText(stringResult3, intl5.string(_modDef2892.WZwGFX));
  const useAgeSpecificText2 = useAgeSpecificText12.useAgeSpecificText;
  useAgeSpecificText12;
  const intl6 = intl37.intl;
  const stringResult4 = intl6.string(_modDef2892.FcKkcr);
  const intl7 = intl37.intl;
  const ageSpecificText2 = useAgeSpecificText2(stringResult4, intl7.string(_modDef2892.PQtDFk));
  const useAgeSpecificText3 = useAgeSpecificText12.useAgeSpecificText;
  useAgeSpecificText12;
  const intl8 = intl37.intl;
  const stringResult5 = intl8.string(_modDef2892["dES/2r"]);
  const intl9 = intl37.intl;
  const ageSpecificText3 = useAgeSpecificText3(stringResult5, intl9.string(_modDef2892.ep6mdN));
  const useAgeSpecificText4 = useAgeSpecificText12.useAgeSpecificText;
  useAgeSpecificText12;
  const intl10 = intl37.intl;
  const string = intl10.string;
  const tmp18 = _modDef2892;
  const stringResult6 = string(tmp3 ? tmp18.kV1E48 : tmp18.GWPcQg);
  const intl11 = tmp4(1114).intl;
  const string2 = intl11.string;
  const tmpResult = _modDef2892;
  const ageSpecificText4 = useAgeSpecificText4(stringResult6, string2(tmp3 ? tmpResult["2JzvO4"] : tmpResult.yFnKIg));
  const useAgeSpecificText5 = useAgeSpecificText12.useAgeSpecificText;
  useAgeSpecificText12;
  const intl12 = tmp4(1114).intl;
  const stringResult7 = intl12.string(_modDef2892["30+sih"]);
  const intl13 = tmp4(1114).intl;
  const ageSpecificText5 = useAgeSpecificText5(stringResult7, intl13.string(tmp(2892)["0cuLn1"]));
  const useAgeSpecificText6 = useAgeSpecificText12.useAgeSpecificText;
  useAgeSpecificText12;
  const intl14 = tmp4(1114).intl;
  const stringResult8 = intl14.string(_modDef2892.tHTyRh);
  const intl15 = tmp4(1114).intl;
  const ageSpecificText6 = useAgeSpecificText6(stringResult8, intl15.string(tmp(2892).TeNlMb));
  const useAgeSpecificText7 = useAgeSpecificText12.useAgeSpecificText;
  useAgeSpecificText12;
  const intl16 = tmp4(1114).intl;
  const stringResult9 = intl16.string(_modDef2892.PfveQ6);
  const intl17 = tmp4(1114).intl;
  const ageSpecificText7 = useAgeSpecificText7(stringResult9, intl17.string(tmp(2892)["f7ofm/"]));
  const useAgeSpecificText8 = useAgeSpecificText12.useAgeSpecificText;
  useAgeSpecificText12;
  const intl18 = tmp4(1114).intl;
  const stringResult10 = intl18.string(_modDef2892.MKeCj3);
  const intl19 = tmp4(1114).intl;
  const ageSpecificText8 = useAgeSpecificText8(stringResult10, intl19.string(tmp(2892).HdcGGl));
  const useAgeSpecificText9 = useAgeSpecificText12.useAgeSpecificText;
  useAgeSpecificText12;
  const intl20 = tmp4(1114).intl;
  const stringResult11 = intl20.string(_modDef2892.wZejZr);
  const intl21 = tmp4(1114).intl;
  const ageSpecificText9 = useAgeSpecificText9(stringResult11, intl21.string(tmp(2892).tdgcf1));
  const useAgeSpecificText10 = useAgeSpecificText12.useAgeSpecificText;
  useAgeSpecificText12;
  const intl22 = tmp4(1114).intl;
  const stringResult12 = intl22.string(_modDef2892.ASf7XN);
  const intl23 = tmp4(1114).intl;
  const ageSpecificText10 = useAgeSpecificText10(stringResult12, intl23.string(tmp(2892)["82y87X"]));
  const useAgeSpecificText11 = useAgeSpecificText12.useAgeSpecificText;
  useAgeSpecificText12;
  const intl24 = tmp4(1114).intl;
  const stringResult13 = intl24.string(_modDef2892["0QDVFN"]);
  const intl25 = tmp4(1114).intl;
  const obj = { header: intl26.string(_modDef2892["/zMYZX"]), description: ageSpecificText, IconComponent: UserPlusIcon.UserPlusIcon };
  const ageSpecificText11 = useAgeSpecificText11(stringResult13, intl25.string(tmp(2892)["1xBHHV"]));
  intl26 = tmp4(1114).intl;
  const items = [obj, , , , , , ];
  const obj2 = { header: intl27.string(_modDef2892["44NEx6"]), description: ageSpecificText2, IconComponent: ServerIcon.ServerIcon };
  intl27 = tmp4(1114).intl;
  items[1] = obj2;
  const obj3 = { header: intl28.string(_modDef2892["Z3G+8h"]), description: intl29.string(_modDef2892.KBgArX), IconComponent: ForumIcon.ForumIcon };
  intl28 = tmp4(1114).intl;
  intl29 = tmp4(1114).intl;
  items[2] = obj3;
  const obj4 = { header: intl30.string(_modDef2892.GNs2ZH), description: intl31.string(_modDef2892.Ief2xc), IconComponent: PhoneIcon.PhoneIcon };
  intl30 = tmp4(1114).intl;
  intl31 = tmp4(1114).intl;
  items[3] = obj4;
  const obj5 = { header: intl32.string(_modDef2892.PjM3r5), description: ageSpecificText3, IconComponent: CreditCardIcon.CreditCardIcon };
  intl32 = tmp4(1114).intl;
  items[4] = obj5;
  const obj6 = { header: intl33.string(_modDef2892.Fv3n8L), description: ageSpecificText4, IconComponent: GiftIcon.GiftIcon };
  intl33 = tmp4(1114).intl;
  items[5] = obj6;
  items[6] = { header: ageSpecificText5, description: ageSpecificText6, IconComponent: FlagIcon.FlagIcon };
  const obj8 = { header: intl34.string(_modDef2892.kyT6pZ), description: ageSpecificText7, IconComponent: ClockIcon.ClockIcon };
  ({ header: ageSpecificText5, description: ageSpecificText6, IconComponent: FlagIcon.FlagIcon });
  intl34 = tmp4(1114).intl;
  const items1 = [obj8, , ];
  const obj9 = { header: intl35.string(_modDef2892["52ld7c"]), description: ageSpecificText8, IconComponent: PiggyBankIcon.PiggyBankIcon };
  intl35 = tmp4(1114).intl;
  items1[1] = obj9;
  const obj10 = { header: intl36.string(_modDef2892.UCuHM8), description: ageSpecificText9, IconComponent: SettingsIcon.SettingsIcon };
  intl36 = tmp4(1114).intl;
  items1[2] = obj10;
  const obj11 = { spacing: 24, children: items2 };
  const Stack = tmp4(5845).Stack;
  items2 = [_false(RowGroup, { title: stringResult, rows: items }), _false(RowGroup, { title: stringResult1, rows: items1 }), ];
  const obj12 = { title: stringResult2, rows: items3 };
  items3 = [{ header: ageSpecificText10, description: ageSpecificText11, IconComponent: XSmallIcon.XSmallIcon, negative: true }];
  ({ header: ageSpecificText10, description: ageSpecificText11, IconComponent: XSmallIcon.XSmallIcon, negative: true });
  items2[2] = _false(RowGroup, obj12);
  return React3(Stack, obj11);
};
