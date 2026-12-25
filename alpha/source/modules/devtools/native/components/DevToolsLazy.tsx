// Module ID: 17005
// Function ID: 17006
// Name: DevToolsLazy
// Dependencies: [19, 9939, 9938, 21, 5920, 17006, 2128, 504, 1383, 10034, 18673, 2]
// Exports: default

// Module 17005 (DevToolsLazy)
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import KeyCommands from "KeyCommands" /* 5920 */;
import react_nativeDefault from "react-native" /* 10034 */;
import react from "react" /* 19 */;
import DeveloperExperimentStore from "DeveloperExperimentStore" /* 9939 */;
import DevToolsSettingsStore from "DevToolsSettingsStore" /* 9938 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = {
  input: "o",
  modifierFlags: KeyCommands.KeyModifierFlags.keyModifierControl,
  eventName: "keyCommandShowDevTools",
  discoverabilityTitle: "Open DevTools Panel",
  onKeyCommand() {
    const promise = asyncRequire(17006, dependencyMap.paths);
    promise.then((navigateToDevTools) => {
      navigateToDevTools.navigateToDevTools();
    });
    return true;
  }
};
let items = [obj];
let result = size.fileFinishedImporting("modules/devtools/native/components/DevToolsLazy.tsx");

export default function DevToolsLazy() {
  let isDeveloper;
  let showDevWidget;
  let stateFromStores;
  const tmp = stateFromStores;
  let obj = stateFromStores(504);
  items = [DeveloperExperimentStore];
  stateFromStores = obj.useStateFromStores(items, () => isDeveloper.isDeveloper);
  const items1 = [DevToolsSettingsStore];
  const obj2 = stateFromStores(504);
  const stateFromStores1 = obj2.useStateFromStores(items1, () => showDevWidget.showDevWidget);
  const effect = react.useEffect(() => {
    let obj = PlatformUtils;
    if (obj.isIOS()) {
      DeveloperExperimentStore.addChangeListener(() => {
        const obj = react_nativeDefault;
        if (obj != null) {
          const result = obj.setIsDiscordDeveloper(stateFromStores);
        }
      });
    }
  });
  const obj3 = stateFromStores(5920);
  const keyCommands = obj3.useKeyCommands(stateFromStores ? items : []);
  if (stateFromStores) {
    if (stateFromStores1) {
      return jsx(tmp(18673).default, {});
    }
  }
  return null;
};
