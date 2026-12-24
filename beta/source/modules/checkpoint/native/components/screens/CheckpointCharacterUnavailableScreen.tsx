// Module ID: 13359
// Function ID: 13360
// Name: CheckpointCharacterUnavailableScreen
// Dependencies: [21, 13335, 13360, 13338, 1114, 3713, 2]
// Exports: default

// Module 13359 (CheckpointCharacterUnavailableScreen)
import intl3 from "intl" /* 1114 */;
import _modDef3713 from "module_3713" /* 3713 */;
import useCheckpointHasUserStatsDefault from "useCheckpointHasUserStats" /* 13335 */;
import CheckpointTextDefault from "CheckpointText" /* 13338 */;
import CheckpointUnavailableScreenDefault from "CheckpointUnavailableScreen" /* 13360 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
({ jsx: c3, jsxs: closure_4 } = Fragment);
const result = size.fileFinishedImporting("modules/checkpoint/native/components/screens/CheckpointCharacterUnavailableScreen.tsx");

export default function CheckpointCharacterUnavailableScreen() {
  let intl2;
  const tmp3 = useCheckpointHasUserStatsDefault();
  const tmp5 = CheckpointUnavailableScreenDefault;
  const tmp7 = CheckpointTextDefault;
  const intl = intl3.intl;
  const string = intl.string;
  const tmp9 = _modDef3713;
  const children = [, ];
  const obj = { isStepHeading: true, variant: "heading-lg/medium", children: string(tmp3 ? tmp9.vcRnnQ : tmp9.crKDpM) };
  children[0] = _false(tmp7, obj);
  let tmp6Result = !tmp3;
  const tmp4 = React3;
  if (tmp6Result) {
    const obj2 = { variant: "heading-lg/medium", children: intl2.string(_modDef3713["2GRr6H"]) };
    const tmpResult = CheckpointTextDefault;
    intl2 = intl3.intl;
    tmp6Result = tmp6(tmpResult, obj2);
  }
  children[1] = tmp6Result;
  return tmp4(tmp5, { children });
};
