// Module ID: 20412
// Function ID: 20413
// Name: SoundboardButtonCoachmark
// Dependencies: [19, 17, 5164, 21, 5315, 20413, 18998, 1114, 13706, 11647, 2]
// Exports: default

// Module 20412 (SoundboardButtonCoachmark)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import intl4 from "intl" /* 1114 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5164 */;
import AssetRegistryDefault from "AssetRegistry" /* 13706 */;
import soundboard_SoundboardActionCreators from "soundboard/SoundboardActionCreators" /* 18998 */;
import SpeakerSpotIllustration from "SpeakerSpotIllustration" /* 20413 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

function SoundboardButtonCoachmarkImage() {
  return <View style={closure_7().imageContainer}>{jsx(SpeakerSpotIllustration.SpeakerSpotIllustration, { width: 150, resizeMode: "contain" })}</View>;
}
const View = react_native.View;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
const jsx = Fragment.jsx;
let closure_7 = createStyles.createStyles({ imageContainer: { alignItems: "center", justifyContent: "center" } });
let result = size.fileFinishedImporting("modules/voice_panel/native/controls/buttons/SoundboardButtonCoachmark.tsx");

export default function SoundboardButtonCoachmark(isVisible) {
  let constants;
  isVisible = isVisible.isVisible;
  const channel = isVisible.channel;
  const markAsDismissed = isVisible.markAsDismissed;
  let onButtonPress;
  const items = [channel, markAsDismissed];
  const anchorRef = isVisible.anchorRef;
  onButtonPress = onButtonPress.useCallback(() => {
    if (null != channel) {
      const obj2 = { channel: tmp, analyticsSource: "SOUNDBOARD_BUTTON_COACHMARK" };
      const obj = soundboard_SoundboardActionCreators;
      const result = obj.showSoundboardSoundPickerActionSheet(obj2);
    }
    markAsDismissed(ContentDismissActionType.TAKE_ACTION);
  }, items);
  const items1 = [isVisible, onButtonPress, markAsDismissed];
  const memo = onButtonPress.useMemo(() => {
    let intl;
    let intl2;
    let intl3;
    const obj = {
      title: intl.string(intl4.t.UaGc2V),
      description: intl2.string(intl4.t.lyhz2x),
      position: "top",
      renderImgComponent() {
        return closure_1_6(closure_1_8, {});
      },
      visible: isVisible,
      onDismiss() {
        return markAsDismissed(constants.DISMISS);
      },
      buttonIcon: AssetRegistryDefault,
      buttonLabel: intl3.string(intl4.t["6EJvHt"]),
      buttonVariant: "primary",
      onButtonPress
    };
    intl = intl4.intl;
    intl2 = intl4.intl;
    intl3 = intl4.intl;
    return obj;
  }, items1);
  let obj = isVisible(markAsDismissed[9]);
  const coachmark = obj.useCoachmark(anchorRef, memo);
  const items2 = [isVisible, coachmark];
  const effect = onButtonPress.useEffect(() => {
    const tmp = isVisible;
    if (tmp) {
      coachmark(true);
    }
  }, items2);
  return null;
};
