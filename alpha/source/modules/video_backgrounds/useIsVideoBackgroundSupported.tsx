// Module ID: 14695
// Function ID: 14696
// Name: useIsVideoBackgroundSupported
// Dependencies: [2139, 504, 5703, 2]
// Exports: default

// Module 14695 (useIsVideoBackgroundSupported)
import get_initialized from "get initialized" /* 504 */;
import isVideoBackgroundSupportedDefault from "isVideoBackgroundSupported" /* 5703 */;
import MediaEngineStore from "MediaEngineStore" /* 2139 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/video_backgrounds/useIsVideoBackgroundSupported.tsx");

export default function useIsVideoBackgroundSupported() {
  const items = [MediaEngineStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, () => isVideoBackgroundSupportedDefault(MediaEngineStore));
};
