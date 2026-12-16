// Module ID: 14558
// Function ID: 14559
// Name: useIsVideoBackgroundSupported
// Dependencies: [2138, 504, 5707, 2]
// Exports: default

// Module 14558 (useIsVideoBackgroundSupported)
import get_initialized from "get initialized" /* 504 */;
import isVideoBackgroundSupportedDefault from "isVideoBackgroundSupported" /* 5707 */;
import MediaEngineStore from "MediaEngineStore" /* 2138 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/video_backgrounds/useIsVideoBackgroundSupported.tsx");

export default function useIsVideoBackgroundSupported() {
  const items = [MediaEngineStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, () => isVideoBackgroundSupportedDefault(MediaEngineStore));
};
