// Module ID: 18757
// Function ID: 18758
// Name: ChannelReorderActionSheet
// Dependencies: [19, 5737, 21, 5299, 575, 5836, 5810, 5820, 7776, 1114, 5044, 5827, 7015, 6924, 5736, 2]
// Exports: default

// Module 18757 (ChannelReorderActionSheet)
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import _modDef5044 from "module_5044" /* 5044 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import useIsScreenReaderEnabled from "useIsScreenReaderEnabled" /* 5810 */;
import react_native from "react-native" /* 5820 */;
import Text_Text from "Text/Text" /* 5827 */;
import useMountEffect from "useMountEffect" /* 5836 */;
import TableRow from "TableRow" /* 6924 */;
import ActionSheet2 from "ActionSheet" /* 7776 */;
import react from "react" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5737 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let action;

let closure_4;
let hasOwnProperty;
let obj2;
let tmp2;
const TableRowGroup2 = tmp2(7015);
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let obj = { heading: obj2 };
obj2 = { textAlign: "center", paddingVertical: nativeDefault.space.PX_16 };
let closure_6 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/guild_settings/native/ChannelReorderActionSheet.tsx");

export default function ChannelReorderActionSheet(arg0) {
  let intl;
  let items;
  let name;
  let options;
  let ref;
  let title;
  ({ sheetKey: require, name, title, options, returnRef: importDefault, onClose: dependencyMap } = arg0);
  const tmp = closure_6();
  let obj = useMountEffect;
  const unmountEffect = obj.useUnmountEffect(() => {
    let isScreenReaderEnabled = !ActionSheetStore.isOpen();
    ActionSheetStore.isOpen();
    if (isScreenReaderEnabled) {
      const obj = useIsScreenReaderEnabled;
      isScreenReaderEnabled = obj.getIsScreenReaderEnabled();
    }
    if (isScreenReaderEnabled) {
      if (null != dependencyMap) {
        tmp5();
      } else {
        const obj3 = { ref: importDefault, delay: 300 };
        const obj2 = react_native;
        const result = obj2.setAccessibilityFocus(obj3);
      }
    }
  });
  const tmp5 = closure_5;
  let obj2 = { dismissAccessibilityLabel: intl.formatToPlainString(_modDef5044.E7pYdc, { name }), children: items };
  const ActionSheet = ActionSheet2.ActionSheet;
  intl = intl2.intl;
  let obj3 = { variant: "heading-lg/semibold", style: tmp.heading, children: title };
  const Heading = Text_Text.Heading;
  if (title == null) {
    title = name;
  }
  items = [tmp6(Heading, obj3), ];
  const obj4 = {
    hasIcons: false,
    children: options.map((action) => {
      let label;
      let name;
      action = action.action;
      ({ name, label } = action);
      let obj = {
        label,
        onPress() {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet(require);
          action();
        }
      };
      return closure_1_4(TableRow.TableRow, obj, name);
    })
  };
  const TableRowGroup = TableRowGroup2.TableRowGroup;
  items[1] = closure_4(TableRowGroup, obj4);
  return tmp5(ActionSheet, obj2);
};
