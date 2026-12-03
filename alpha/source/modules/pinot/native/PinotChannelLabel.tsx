// Module ID: 11543
// Function ID: 11544
// Name: PinotChannelLabel
// Dependencies: [19, 17, 21, 5154, 1112, 3644, 11544, 11545, 11550, 2]
// Exports: PinotChannelLabel, getPinotChannelLabelText

// Module 11543 (PinotChannelLabel)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1112 */;
import _modDef3644 from "module_3644" /* 3644 */;
import PinotChannelLabelAnchor from "PinotChannelLabelAnchor" /* 11544 */;
import useAttachPinotMemberCoachmark from "useAttachPinotMemberCoachmark" /* 11545 */;
import ChannelHeaderShared from "ChannelHeaderShared" /* 11550 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

const View = react_native.View;
const jsx = Fragment.jsx;
let closure_6 = createStyles.createStyles((marginStart) => {
  const obj = { label: obj2 };
  return obj;
});
const result = size.fileFinishedImporting("modules/pinot/native/PinotChannelLabel.tsx");

export function getPinotChannelLabelText() {
  const intl = intl2.intl;
  return intl.string(_modDef3644.uneDIi);
}
export function PinotChannelLabel(arg0) {
  let channel;
  let insetStart;
  let intl;
  ({ channel, insetStart } = arg0);
  if (insetStart === undefined) {
    insetStart = 0;
  }
  const tmp = closure_6(insetStart);
  const obj = PinotChannelLabelAnchor;
  const pinotChannelLabelAnchor = obj.usePinotChannelLabelAnchor(channel.id);
  const ref = pinotChannelLabelAnchor.ref;
  const onLayout = pinotChannelLabelAnchor.onLayout;
  const ref1 = react.useRef(null);
  const obj2 = useAttachPinotMemberCoachmark;
  const attachPinotMemberCoachmark = obj2.useAttachPinotMemberCoachmark(ref1, channel, "bottom");
  const items = [ref];
  ({ children: intl.string(_modDef3644.uneDIi) });
  const SubtitleText = ChannelHeaderShared.SubtitleText;
  intl = intl2.intl;
  return <View ref={react.useCallback((current) => {
    ref1.current = current;
    ref(current);
  }, items)} onLayout={onLayout} collapsable={false} style={tmp.label}>{null}</View>;
}
