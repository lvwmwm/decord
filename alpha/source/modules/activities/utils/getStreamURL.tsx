// Module ID: 16303
// Function ID: 16304
// Name: getStreamURL
// Dependencies: [2153, 2]
// Exports: default

// Module 16303 (getStreamURL)
import Constants from "Constants" /* 2153 */;
import size from "module_2" /* 2 */;

const validStreamURL = Constants.validStreamURL;
const result = size.fileFinishedImporting("modules/activities/utils/getStreamURL.tsx");

export default function getStreamURL(url) {
  if (null != url) {
    if (null != url.url) {
      if (validStreamURL.test(url.url)) {
        return url.url;
      }
    }
  }
};
