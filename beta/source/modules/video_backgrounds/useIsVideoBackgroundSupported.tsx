// Module ID: 14361
// Function ID: 14362
// Name: useIsVideoBackgroundSupported
// Dependencies: [2136, 504, 5586, 2]
// Exports: default

// Module 14361 (useIsVideoBackgroundSupported)
import get_initialized from "get initialized" /* 504 */;
import isVideoBackgroundSupportedDefault from "isVideoBackgroundSupported" /* 5586 */;
import MediaEngineStore from "MediaEngineStore" /* 2136 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/video_backgrounds/useIsVideoBackgroundSupported.tsx");

export default function useIsVideoBackgroundSupported() {
  const items = [MediaEngineStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, () => isVideoBackgroundSupportedDefault(MediaEngineStore));
};
