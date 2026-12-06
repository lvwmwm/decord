// Module ID: 18630
// Function ID: 18631
// Name: useSoundboardConfig
// Dependencies: [19, 5035, 2136, 5032, 504, 18631, 18632, 5218, 5019, 14330, 1113, 2]
// Exports: default

// Module 18630 (useSoundboardConfig)
import DismissibleContentConstants from "DismissibleContentConstants" /* 5032 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 5218 */;
import canChannelUseSoundboardDefault from "canChannelUseSoundboard" /* 14330 */;
import soundboard_SoundboardActionCreators from "soundboard/SoundboardActionCreators" /* 18632 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5035 */;
import MediaEngineStore from "MediaEngineStore" /* 2136 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
const SoundboardButtonLocation = { VOICE_CONTROLS: "call control drawer", VOICE_PANEL_CONTROLS: "voice panel controls", VOICE_PANEL_DOCK: "voice panel dock" };
let result = size.fileFinishedImporting("modules/voice_panel/native/hooks/useSoundboardConfig.tsx");

export default function useSoundboardConfig(arg0, analyticsSource) {
  let closure_0;
  let deaf;
  let enabled;
  let stringResult;
  let tmp7;
  _require = arg0;
  let tmp = _require;
  let obj = require("get initialized");
  const items = [MediaEngineStore];
  const stateFromStores = obj.useStateFromStores(items, () => deaf.isDeaf());
  const tmp4 = obj;
  if (obj.VOICE_CONTROLS !== analyticsSource) {
    let flag;
    if (tmp4.VOICE_PANEL_CONTROLS !== analyticsSource) {
      flag = false;
    }
    const tmpResult = tmp(enabled[5]);
    enabled = tmpResult.useSoundboardMobileNUXConfig({ location: "useSoundboardConfig" }).enabled;
    const items1 = [arg0, analyticsSource, enabled];
    const items2 = [arg0];
    const callback = react.useCallback(() => {
      let flag;
      const channel = ChannelStore.getChannel(closure_0);
      if (null != channel) {
        const obj = { channel, analyticsSource, startExpanded: flag };
        flag = true;
        const showSoundboardSoundPickerActionSheet = soundboard_SoundboardActionCreators.showSoundboardSoundPickerActionSheet;
        soundboard_SoundboardActionCreators;
        if (obj.VOICE_CONTROLS !== analyticsSource) {
          flag = true;
          if (obj.VOICE_PANEL_CONTROLS !== analyticsSource) {
            flag = true;
            if (obj.VOICE_PANEL_DOCK === analyticsSource) {
              flag = false;
            }
          }
        }
        const result = showSoundboardSoundPickerActionSheet(obj);
        const tmp3 = enabled;
        if (tmp3) {
          const obj2 = { dismissAction: ContentDismissActionType.INDIRECT_ACTION };
          const tmp6Result = DismissibleContentUnsafeUtils;
          const result1 = tmp6Result.UNSAFE_markDismissibleContentAsDismissed(tmp6(5019).DismissibleContent.SOUNDBOARD_MOBILE_COACHMARK_NUX, obj2);
        }
      }
    }, items1);
    let obj2 = { visible: flag, handlePress: callback, disabled: tmp7, disabledAccessibilityHint: stringResult };
    stringResult = undefined;
    tmp7 = stateFromStores || !react.useMemo(() => {
      const tmp = canChannelUseSoundboardDefault;
      return tmp(ChannelStore.getChannel(closure_0));
    }, items2);
    if (stateFromStores) {
      const intl = tmp(tmp2[10]).intl;
      stringResult = intl.string(tmp(tmp2[10]).t.X1lQli);
    }
    return obj2;
  }
  flag = true;
};
export { SoundboardButtonLocation };
