// Module ID: 15005
// Function ID: 15006
// Name: InAppReportsInfoRowsElement
// Dependencies: [19, 17, 21, 5186, 575, 6927, 15006, 6769, 6662, 5741, 5708, 6891, 6800, 2]
// Exports: default

// Module 15005 (InAppReportsInfoRowsElement)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5708 */;
import CustomMarkupAll from "CustomMarkup" /* 5741 */;
import VoiceNormalIcon from "VoiceNormalIcon" /* 6769 */;
import TableRow2 from "TableRow" /* 6800 */;
import TableRowGroup2 from "TableRowGroup" /* 6891 */;
import EyeSlashIcon from "EyeSlashIcon" /* 6927 */;
import MicrophoneWarningIcon from "MicrophoneWarningIcon" /* 15006 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let icon;

let hasOwnProperty;
let metroRequire;
let obj2;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let obj = { container: obj2 };
obj2 = { alignSelf: "stretch", marginHorizontal: nativeDefault.space.PX_16, marginBottom: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_8 };
let closure_7 = createStyles.createStyles(obj);
let obj3 = { eye_slash: EyeSlashIcon.EyeSlashIcon, microphone_warning: MicrophoneWarningIcon.MicrophoneWarningIcon, voice: VoiceNormalIcon.VoiceNormalIcon };
const result = size.fileFinishedImporting("modules/in_app_reports/native/components/InAppReportsInfoRowsElement.tsx");

export default function InfoRowsElement(element) {
  let footer;
  let items;
  let rows;
  element = element.element;
  const tmp2 = dependencyMap;
  const tmp = closure_7();
  const data = element.data;
  ({ rows, footer } = data);
  let tmp6Result = null;
  if (data.is_localized) {
    let obj = { style: tmp.container, children: items };
    const obj2 = { variant: "body-sm/medium", color: "text-default", accessibilityRole: "header", children: tmp4 };
    items = [hasOwnProperty(Text_Text.Text, obj2), ];
    let tmp3Result;
    const TableRowGroup = TableRowGroup2.TableRowGroup;
    const tmp6 = metroRequire;
    const tmp7 = View;
    const tmp8 = hasOwnProperty;
    if (null != footer) {
      tmp3Result = tmp3(footer);
    }
    obj3 = {
      hasIcons: true,
      helperText: tmp3Result,
      children: rows.map((icon) => {
          let description;
          let title;
          let tmp2Result;
          icon = icon.icon;
          ({ title, description } = icon);
          const obj = { label: title, subLabel: description, icon: tmp2Result };
          tmp2Result = undefined;
          const TableRow = TableRow2.TableRow;
          if (null != obj3[icon]) {
            tmp2Result = tmp2(tmp, {});
          }
          return closure_1_5(TableRow, obj, icon);
        })
    };
    items[1] = tmp8(TableRowGroup, obj3);
    tmp6Result = tmp6(tmp7, obj);
  }
  return tmp6Result;
};
