// Module ID: 14858
// Function ID: 14859
// Name: useIsVideoBackgroundSupported
// Dependencies: [2140, 504, 5799, 2]
// Exports: default

// Module 14858 (useIsVideoBackgroundSupported)
import get_initialized from "get initialized" /* 504 */;
import isVideoBackgroundSupportedDefault from "isVideoBackgroundSupported" /* 5799 */;
import MediaEngineStore from "MediaEngineStore" /* 2140 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/video_backgrounds/useIsVideoBackgroundSupported.tsx");

export default function useIsVideoBackgroundSupported() {
  const items = [MediaEngineStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, () => isVideoBackgroundSupportedDefault(MediaEngineStore));
};
