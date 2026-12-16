// Module ID: 18967
// Function ID: 18968
// Name: SoundboardHooks
// Dependencies: [5, 19, 5311, 1194, 18958, 7723, 504, 5317, 5429, 5143, 11939, 2]
// Exports: useMaybeFetchSoundboardSounds, useSoundButtonStyleConfig

// Module 18967 (SoundboardHooks)
import Sheet_BottomSheet from "Sheet/BottomSheet" /* 7723 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5311 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import SoundboardStyleConstants from "SoundboardStyleConstants" /* 18958 */;
import size from "module_2" /* 2 */;

let c0, c1;

let metroImportDefault;
let metroRequire;
({ SOUNDS_PER_ROW: metroRequire, SOUND_ROW_PADDING: metroImportDefault } = SoundboardStyleConstants);
const result = size.fileFinishedImporting("modules/soundboard/native/SoundboardHooks.tsx");

export function useSoundButtonStyleConfig() {
  let obj2;
  const obj = { buttonWidth: (obj2.useBottomSheetWidth() - metroImportDefault) / metroRequire };
  obj2 = Sheet_BottomSheet;
  return obj;
}
export function useMaybeFetchSoundboardSounds(shouldFetch) {
  let saturation;
  let theme;
  shouldFetch = shouldFetch.shouldFetch;
  let obj = shouldFetch(504);
  const items = [AccessibilityStore];
  const stateFromStores = obj.useStateFromStores(items, () => saturation.saturation);
  let obj2 = shouldFetch(504);
  const items1 = [ThemeStore];
  const items2 = [
    stateFromStores,
    obj2.useStateFromStores(items1, () => {
      const obj = shouldFetch(dependencyMap[7]);
      return obj.isThemeDark(theme.theme);
    }),
    shouldFetch
  ];
  const effect = react.useEffect(() => {
    function fetchAndHydrateColors() {
      return obj(...arguments);
    }
    let obj = function _fetchAndHydrateColors() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let obj2;
        if (c0 === 2) {
          c0 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp2 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj3 = { value, done: true };
            return obj3;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          try {
            c0 = 2;
            if (0 === c1) {
              if (arg0 === 1) {
                c0 = 3;
                throw value;
              } else if (arg0 === 2) {
                c0 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                const tmp12 = c0;
                if (tmp12) {
                  const ignoreErrors = closure_2_0(closure_2_1[8]).ignoreErrors;
                  const tmp6 = closure_2_0(closure_2_1[8]);
                  const FrecencyUserSettingsActionCreators = closure_2_0(closure_2_1[9]).FrecencyUserSettingsActionCreators;
                  ignoreErrors(FrecencyUserSettingsActionCreators.loadIfNecessary());
                  c1 = 1;
                  c0 = 1;
                  const obj5 = { value: obj2.maybeFetchSoundboardSounds(), done: false };
                  obj2 = closure_2_0(closure_2_1[10]);
                  return obj5;
                }
              }
            } else if (arg0 === 1) {
              c0 = 3;
              throw value;
            } else if (arg0 === 2) {
              c0 = 3;
              obj = { value, done: true };
              return obj;
            }
            c0 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          } catch (tmp8) {
            c0 = 3;
            throw tmp8;
          }
        }
      });
      return obj(...arguments);
    };
    !fetchAndHydrateColors();
  }, items2);
}
