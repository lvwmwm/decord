// Module ID: 20644
// Function ID: 20645
// Name: SoundboardSoundEditModalRootScreen
// Dependencies: [5, 32, 19, 17, 6744, 1392, 21, 5242, 575, 20645, 20646, 8889, 5771, 1149, 8851, 1506, 7344, 20639, 11848, 5916, 5952, 6884, 7914, 1113, 20647, 6969, 5762, 6865, 11531, 7632, 1416, 9523, 14457, 5776, 2]
// Exports: default

// Module 20644 (SoundboardSoundEditModalRootScreen)
import nativeDefault from "native" /* 575 */;
import openEmojiPickerActionSheet from "openEmojiPickerActionSheet" /* 11531 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import SoundboardConstants from "SoundboardConstants" /* 6744 */;
import EmojiConstants from "EmojiConstants" /* 1392 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _undefined, c7, c8, navigation;

let c10;
let c9;
let closure_12;
let map1;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let unpackModuleId;
let react = react_mod;
({ ScrollView: metroRequire, View: metroImportDefault } = react_native);
({ MAX_LENGTH_SOUND_NAME: metroImportAll, MAX_SOUND_LENGTH_SECONDS: c9 } = SoundboardConstants);
({ EMOJI_URL_BASE_SIZE: c10, EmojiIntention: unpackModuleId } = EmojiConstants);
({ jsx: closure_12, jsxs: map1 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, label: obj3, previewButton: obj4, emojiPreview: obj5 };
obj2 = { padding: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { marginTop: nativeDefault.space.PX_8, marginBottom: nativeDefault.space.PX_8 };
obj4 = { marginTop: nativeDefault.space.PX_24 };
obj5 = { backgroundColor: nativeDefault.colors.INPUT_BACKGROUND_DEFAULT, paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_12, marginBottom: nativeDefault.space.PX_16, borderRadius: nativeDefault.radii.lg, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
let closure_14 = createStyles(obj);
const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/SoundboardSoundEditModalRootScreen.tsx");

export default function SoundboardSoundEditModalRootScreen(localSource) {
  let Button;
  let c6;
  let closure_5;
  let combined;
  let emojiName;
  let emojiURL;
  let first;
  let guildId;
  let intl;
  let intl2;
  let intl4;
  let intl5;
  let items1;
  let items2;
  let obj15;
  let sound;
  let str2;
  let tmp41Result;
  let tmp5;
  ({ guildId: require, sound } = localSource);
  localSource = localSource.localSource;
  const onSaved = localSource.onSaved;
  let defaultValue;
  react = undefined;
  c6 = undefined;
  let first1;
  let first2;
  let closure_9;
  let first3;
  let closure_11;
  let first4;
  let first5;
  closure_14 = undefined;
  let closure_15;
  navigation = undefined;
  let closure_17;
  let closure_18;
  let closure_19;
  let tmp = closure_14();
  let obj = react;
  let str;
  const useState = react.useState;
  if (sound != null) {
    str = sound.name;
  }
  if (str == null) {
    str = "";
  }
  const tmp3 = defaultValue(useState(str), 2);
  defaultValue = tmp3[0];
  react = tmp3[1];
  let tmp4 = defaultValue(obj.useState(null), 2);
  [tmp5, c6] = tmp4;
  let num;
  const useState2 = obj.useState;
  if (sound != null) {
    num = sound.volume;
  }
  if (num == null) {
    num = 1;
  }
  const tmp2Result = defaultValue(useState2(num), 2);
  first1 = tmp2Result[0];
  let emojiId;
  let tmp8 = tmp2Result[1];
  const useState3 = obj.useState;
  if (sound != null) {
    emojiId = sound.emojiId;
  }
  let obj2 = { emojiId, emojiName };
  emojiName = undefined;
  if (sound != null) {
    emojiName = sound.emojiName;
  }
  const tmp2Result5 = defaultValue(useState3(obj2), 2);
  first2 = tmp2Result5[0];
  closure_9 = tmp2Result5[1];
  const tmp2Result6 = defaultValue(obj.useState(false), 2);
  first3 = tmp2Result6[0];
  closure_11 = tmp2Result6[1];
  const tmp2Result7 = defaultValue(obj.useState(0), 2);
  first4 = tmp2Result7[0];
  let tmp17 = tmp2Result7[1];
  const tmp2Result8 = defaultValue(obj.useState(null), 2);
  first5 = tmp2Result8[0];
  let tmp21 = sound;
  const tmp22 = localSource;
  let tmp20 = tmp2Result8[1];
  let tmp23 = sound(localSource[9])(first2);
  let soundId;
  let tmp24 = sound(localSource[10]);
  if (sound != null) {
    soundId = sound.soundId;
  }
  const tmp24Result = tmp24(soundId, first1);
  closure_14 = tmp21(tmp22[11])();
  closure_15 = obj.useRef(null);
  let tmp27 = require;
  let obj3 = require("useMountEffect");
  const unmountEffect = obj3.useUnmountEffect(() => {
    function removeLocalSource(uri) {
      return obj(...arguments);
    }
    let obj = function _removeLocalSource() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let closure_0 = arg0;
        if (c8 === 2) {
          c8 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          while (true) {
            let closure_1;
            let items1;
            let CacheDirPath;
            let DocumentsDirPath;
            let c5;
            let closure_6;
            let closure_7;
            let length;
            c8 = 2;
            let tmp4 = c7;
            if (0 === c7) {
              if (arg0 === 1) {
                c8 = 3;
                throw value;
              } else if (arg0 === 2) {
                c8 = 3;
                let obj5 = { value, done: true };
                return obj5;
              } else {
                let closure_4 = tmp;
                let closure_3 = tmp4;
                closure_1 = undefined;
                items1 = undefined;
                CacheDirPath = undefined;
                DocumentsDirPath = undefined;
                c5 = undefined;
                closure_6 = undefined;
                closure_7 = undefined;
                length = undefined;
                let c6 = 1;
                c7 = 2;
                c8 = 1;
                let obj6 = { value: ref.current, done: false };
                return obj6;
              }
            } else {
              if (1 === tmp4) {
                c6 = 0;
              } else if (2 === tmp4) {
                if (arg0 === 1) {
                  c8 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c6 = 0;
                  c8 = 3;
                  let obj7 = { value, done: true };
                  return obj7;
                } else {
                  c6 = 0;
                }
              } else if (3 === tmp4) {
                c6 = 0;
                closure_1.return();
                throw closure_1_5;
              } else {
                if (4 === tmp4) {
                  c6 = 2;
                } else if (arg0 === 1) {
                  c8 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c6 = 0;
                  closure_1.return();
                  c8 = 3;
                  obj = { value, done: true };
                  return obj;
                } else {
                  c6 = 2;
                }
                c6 = 0;
                closure_1.return();
                c8 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
              let _decodeURI = decodeURI;
              decodeURI(closure_0.replace(/^file:\/\//, ""));
              let obj3 = sound(localSource[13]);
              items1 = obj3.getConstants();
              CacheDirPath = items1.CacheDirPath;
              DocumentsDirPath = items1.DocumentsDirPath;
              let items = ["cache", CacheDirPath];
              items1 = [items, ];
              let items2 = ["documents", DocumentsDirPath];
              items1[1] = items2;
              closure_1 = items1[Symbol.iterator]();
              while (closure_1 !== undefined) {
                c6 = 2;
                c5 = tmp22;
                closure_6 = first(c5, 2);
                closure_7 = closure_6[0];
                length = closure_6[1];
                let _HermesInternal = HermesInternal;
                if (closure_1.startsWith("" + length + "/")) {
                  c6 = 3;
                  let obj4 = closure_2_0(localSource[14]);
                  c7 = 5;
                  c8 = 1;
                  let obj8 = { value: obj4.removeFile(closure_7, closure_1.slice(length.length + 1)), done: false };
                  return obj8;
                } else {
                  c6 = 0;
                  continue;
                }
              }
              c8 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          }
        }
      });
      return obj(...arguments);
    };
    if (null != localSource) {
      const tmp = removeLocalSource(localSource.uri);
    }
  });
  let obj4 = require("useNavigation");
  navigation = obj4.useNavigation();
  closure_17 = obj.useRef(false);
  const tmp21Result = tmp21(tmp22[16]);
  const tmp21ResultResult = tmp21Result(onSaved(function*(arg0, value) {
    let closure_2;
    let emojiName;
    let v2;
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c5;
      try {
        let emojiId;
        let firstFieldErrorMessage;
        c7 = 2;
        if (0 === _undefined) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_3 = tmp;
            localSource = tmp4;
            emojiId = undefined;
            firstFieldErrorMessage = undefined;
            if (!ref2.current) {
              ref2.current = true;
              closure_11(true);
              _undefined(null);
              c5 = 2;
              if (null != localSource) {
                const obj5 = { guildId: require, name, volume: first1, emojiId: null, emojiName: null, localSource: tmp71, durationMs: first4, trim: first5 };
                ({ emojiId: obj7.emojiId, emojiName: obj7.emojiName } = first2);
                const obj6 = emojiId(localSource[17]);
                ref.current = obj6.createSoundboardSound(obj5);
                _undefined = 3;
                c7 = 1;
                const obj8 = { value: ref.current, done: false };
                return obj8;
              } else {
                const obj9 = { guildId: require, soundId: sound.soundId, name, volume: first1, emojiId, emojiName };
                const tmp93 = emojiId(localSource[18]);
                emojiId = first2.emojiId;
                const updateSound = tmp93.updateSound;
                const tmp98 = first2;
                if (emojiId == null) {
                  emojiId = null;
                }
                emojiName = tmp98.emojiName ?? null;
                _undefined = 4;
                c7 = 1;
                const obj10 = { value: updateSound(obj9), done: false };
                return obj10;
              }
            }
          }
        } else if (1 === _undefined) {
          c5 = 0;
          closure_131_17.current = false;
          const tmp59 = closure_4;
          if (closure_131_14()) {
            closure_131_11(false);
          }
          throw tmp59;
        } else if (2 === _undefined) {
          c5 = 1;
          localSource = closure_4;
          const self = this;
          const self2 = this;
          const tmp35 = new emojiName(localSource[19])(localSource);
          emojiId = tmp35;
          firstFieldErrorMessage = emojiId.getFirstFieldErrorMessage("name");
          if (null != firstFieldErrorMessage) {
            if (closure_131_14()) {
              closure_131_6(firstFieldErrorMessage);
            }
            c5 = 0;
            closure_131_17.current = false;
            if (closure_131_14()) {
              closure_131_11(false);
            }
            c7 = 3;
            const obj11 = { value: undefined, done: true };
            return obj11;
          }
          const obj3 = emojiId(localSource[20]);
          obj3.presentError(emojiId.getAnyErrorMessage());
        } else {
          if (3 === _undefined) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              closure_131_17.current = false;
              if (closure_131_14()) {
                closure_131_11(false);
              }
              c7 = 3;
              const obj19 = { value, done: true };
              return obj19;
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            closure_131_17.current = false;
            if (closure_131_14()) {
              closure_131_11(false);
            }
            c7 = 3;
            const obj = { value, done: true };
            return obj;
          }
          c5 = 0;
          closure_131_17.current = false;
          if (closure_131_14()) {
            closure_131_11(false);
          }
          if (closure_131_14()) {
            closure_131_3();
          }
        }
        c7 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp83) {
        closure_4 = tmp83;
        if (0 === c5) {
          c7 = 3;
          throw tmp83;
        } else if (1 === tmp85) {
          _undefined = 1;
        } else {
          _undefined = 2;
        }
      }
    }
  }));
  closure_18 = tmp21ResultResult;
  if (null != first5) {
    first4 = first5.endMs - first5.startMs;
  }
  let tmp32 = defaultValue.length >= 2;
  if (tmp32) {
    let tmp33 = null == localSource;
    if (!tmp33) {
      let tmp34 = first4 > 0;
      if (tmp34) {
        let tmp35 = closure_9;
        let num2 = 1000;
        tmp34 = first4 <= 1000 * closure_9;
      }
      tmp33 = tmp34;
    }
    tmp32 = tmp33;
  }
  closure_19 = tmp32;
  let items = [navigation, first3, tmp32, tmp21ResultResult];
  const layoutEffect = obj.useLayoutEffect(() => {
    let onPress;
    let obj = {
      headerRight: first3 ? (() => first4(guildId(localSource[21]).HeaderSubmittingIndicator, {})) : (() => {
        let intl;
        const obj = { text: intl.string(require("intl").t.bZY171), onPress, disabled: !closure_1_19 };
        const HeaderActionButton = require("HeaderActionButton").HeaderActionButton;
        intl = require("intl").intl;
        return first4(HeaderActionButton, obj);
      })
    };
    navigation.setOptions(obj);
  }, items);
  let tmp37 = first5;
  let obj5 = { contentContainerStyle: tmp.container, keyboardShouldPersistTaps: "always", children: items1 };
  let tmp39 = null;
  let tmp38 = c6;
  if (null != localSource) {
    let tmp40 = first4;
    let obj6 = { source: localSource, volume: first1, onDurationChange: tmp17, onTrimChange: tmp20 };
    tmp39 = first4(tmp21(tmp22[24]), obj6);
  }
  items1 = [tmp39, , , , , , ];
  let tmp41 = first4;
  let obj7 = {
    label: intl.string(tmp27(tmp22[23]).t.NpJGaM),
    maxLength: first2,
    defaultValue,
    onChange(arg0) {
      closure_5(arg0);
      _undefined(null);
    },
    errorMessage: tmp5,
    clearable: true
  };
  const TextInput = tmp27(tmp22[25]).TextInput;
  intl = tmp27(tmp22[23]).intl;
  items1[1] = tmp41(TextInput, obj7);
  let obj8 = { variant: "body-sm/semibold", color: "text-subtle", style: tmp.label, children: intl2.string(tmp27(tmp22[23]).t["3BQmiC"]) };
  const Text = tmp27(tmp22[26]).Text;
  intl2 = tmp27(tmp22[23]).intl;
  items1[2] = tmp41(Text, obj8);
  let obj9 = {
    style: tmp.emojiPreview,
    onPress() {
      let obj = openEmojiPickerActionSheet;
      let obj2 = {
        pickerIntention: unpackModuleId.SOUNDBOARD,
        guildId: require,
        onPressEmoji(id) {
          if (null != id.id) {
            const obj2 = { emojiId: id.id };
            closure_1_9(obj2);
          } else if (null != id.optionallyDiverseSequence) {
            const obj = { emojiName: id.optionallyDiverseSequence };
            closure_1_9(obj);
          }
        }
      };
      return obj.openEmojiPickerActionSheet(obj2);
    },
    children: items2
  };
  const PressableHighlight = tmp27(tmp22[27]).PressableHighlight;
  if (null != tmp23) {
    let obj10 = { fastImageStyle: { width: 24, height: 24 }, name: str2, src: emojiURL };
    str2 = first2.emojiName;
    const tmp21Result3 = tmp21(tmp22[29]);
    if (str2 == null) {
      str2 = "";
    }
    emojiURL = undefined;
    if (null != first2.emojiId) {
      let obj11 = { id: first2.emojiId, animated: false, size: first3 };
      const tmp21Result4 = tmp21(tmp22[30]);
      emojiURL = tmp21Result4.getEmojiURL(obj11);
    }
    tmp41Result = tmp41(tmp21Result3, obj10);
  } else {
    tmp41Result = tmp41(tmp27(tmp22[31]).ReactionIcon, { size: "md", color: "text-subtle" });
  }
  items2 = [tmp41Result, ];
  const Text2 = tmp27(tmp22[26]).Text;
  if (null != tmp23) {
    let _HermesInternal = HermesInternal;
    combined = ":" + tmp23 + ":";
  } else {
    const intl3 = tmp27(tmp22[23]).intl;
    combined = intl3.string(tmp27(tmp22[23]).t["59QgaD"]);
  }
  items2[1] = tmp41(Text2, { variant: "body-md/semibold", color: "input-placeholder-text-default", children: combined });
  items1[3] = tmp37(PressableHighlight, obj9);
  const obj12 = { variant: "body-sm/semibold", color: "text-subtle", style: tmp.label, children: intl4.string(tmp27(tmp22[23]).t["3CJlb1"]) };
  const Text3 = tmp27(tmp22[26]).Text;
  intl4 = tmp27(tmp22[23]).intl;
  items1[4] = tmp41(Text3, obj12);
  const obj13 = {
    minValue: 0,
    maxValue: 1,
    value: first1,
    onChange: tmp8,
    formatValue(arg0) {
      return "" + Math.round(100 * arg0) + "%";
    },
    accessibilityLabel: intl5.string(tmp27(tmp22[23]).t["3CJlb1"])
  };
  const Slider = tmp27(tmp22[32]).Slider;
  intl5 = tmp27(tmp22[23]).intl;
  items1[5] = tmp41(Slider, obj13);
  let tmp41Result2 = null;
  if (null != sound) {
    const obj14 = { style: tmp.previewButton, children: tmp41(Button, obj15) };
    Button = tmp27(tmp22[33]).Button;
    const intl6 = tmp27(tmp22[23]).intl;
    const string = intl6.string;
    const isPlaying = tmp24Result.isPlaying;
    const t = tmp27(tmp22[23]).t;
    obj15 = { variant: "secondary", text: string(isPlaying ? t.hHBkuG : t.CCRKNz), onPress: tmp24Result.isPlaying ? tmp24Result.stop : tmp24Result.play };
    tmp41Result2 = tmp41(first1, obj14);
  }
  items1[6] = tmp41Result2;
  return tmp37(tmp38, obj5);
};
