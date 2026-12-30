// Module ID: 17122
// Function ID: 17123
// Name: DevToolsLazy
// Dependencies: [19, 9938, 9937, 21, 5921, 17123, 2128, 504, 1383, 10033, 18750, 2]
// Exports: default

// Module 17122 (DevToolsLazy)
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import KeyCommands from "KeyCommands" /* 5921 */;
import react_nativeDefault from "react-native" /* 10033 */;
import react from "react" /* 19 */;
import DeveloperExperimentStore from "DeveloperExperimentStore" /* 9938 */;
import DevToolsSettingsStore from "DevToolsSettingsStore" /* 9937 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = {
  input: "o",
  modifierFlags: KeyCommands.KeyModifierFlags.keyModifierControl,
  eventName: "keyCommandShowDevTools",
  discoverabilityTitle: "Open DevTools Panel",
  onKeyCommand() {
    const promise = asyncRequire(17123, dependencyMap.paths);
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
  const obj3 = stateFromStores(5921);
  const keyCommands = obj3.useKeyCommands(stateFromStores ? items : []);
  if (stateFromStores) {
    if (stateFromStores1) {
      return jsx(tmp(18750).default, {});
    }
  }
  return null;
};
