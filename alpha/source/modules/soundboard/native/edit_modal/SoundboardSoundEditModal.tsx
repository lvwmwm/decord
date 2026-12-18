// Module ID: 20918
// Function ID: 20919
// Name: SoundboardSoundEditModal
// Dependencies: [19, 1071, 21, 5903, 1114, 6980, 20919, 5864, 1259, 7464, 2]

// Module 20918 (SoundboardSoundEditModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import useMountEffectDefault from "useMountEffect" /* 5864 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import react from "react" /* 19 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let ModalAnimation;
let closure_4;
let tmp;
const NavigatorHeader = tmp(6980);
function close() {
  const arr = ModalActionCreatorsDefault;
  arr.pop();
}
class SoundboardSoundEditModal {
  constructor(arg0) {
    let guild_id;
    let localSource;
    let source;
    _require = arg0;
    ({ guildId: importDefault, analyticsSource: dependencyMap, localSource: react } = arg0);
    let tmp = useMountEffectDefault(() => {
      if (null != react) {
        const obj2 = { type: "Soundboard Upload Sound", guild_id: importDefault, source: dependencyMap };
        const obj = AnalyticsUtilsDefault;
        obj.track(constants.OPEN_MODAL, obj2);
      }
    });
    const items = [arg0];
    const memo = react.useMemo(() => {
      let HmsZGS;
      let onSaved;
      let tmpResult;
      let tmp = require;
      const ROOT = constants.ROOT;
      const intl = intl2.intl;
      const string = intl.string;
      if (null != localSource.localSource) {
        HmsZGS = intl2.t["ioD/9I"];
      } else {
        HmsZGS = intl2.t.HmsZGS;
      }
      let obj = {};
      const obj2 = {
        title: string(HmsZGS),
        headerLeft: tmpResult.getHeaderCloseButton(close),
        render() {
          const obj = { onSaved };
          const tmp = guild_id(source[6]);
          const merged = Object.assign(closure_0);
          return closure_2_5(tmp, obj);
        }
      };
      obj[ROOT] = obj2;
      tmpResult = NavigatorHeader;
      return obj;
    }, items);
    return jsx(require("Navigator").Navigator, { screens: memo, initialRouteName: constants2.ROOT });
  }
}
({ AnalyticEvents: closure_4, ModalAnimation } = Constants);
const jsx = Fragment.jsx;
const metroRequire = { ROOT: "ROOT" };
SoundboardSoundEditModal.modalConfig = { animation: ModalAnimation.SLIDE_IN_OUT };
const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/SoundboardSoundEditModal.tsx");

export default SoundboardSoundEditModal;
