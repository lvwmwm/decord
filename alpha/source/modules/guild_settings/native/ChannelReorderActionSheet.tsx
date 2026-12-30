// Module ID: 18969
// Function ID: 18970
// Name: ChannelReorderActionSheet
// Dependencies: [19, 5836, 21, 5398, 575, 5935, 5909, 5919, 7877, 1114, 5109, 5926, 7114, 7023, 5835, 2]
// Exports: default

// Module 18969 (ChannelReorderActionSheet)
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import _modDef5109 from "module_5109" /* 5109 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import useIsScreenReaderEnabled from "useIsScreenReaderEnabled" /* 5909 */;
import react_native from "react-native" /* 5919 */;
import Text_Text from "Text/Text" /* 5926 */;
import useMountEffect from "useMountEffect" /* 5935 */;
import TableRow from "TableRow" /* 7023 */;
import ActionSheet2 from "ActionSheet" /* 7877 */;
import react from "react" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5836 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let action;

let closure_4;
let hasOwnProperty;
let obj2;
let tmp2;
const TableRowGroup2 = tmp2(7114);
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
  let obj2 = { dismissAccessibilityLabel: intl.formatToPlainString(_modDef5109.E7pYdc, { name }), children: items };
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
