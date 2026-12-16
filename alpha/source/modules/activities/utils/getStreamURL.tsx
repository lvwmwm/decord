// Module ID: 15939
// Function ID: 15940
// Name: getStreamURL
// Dependencies: [2151, 2]
// Exports: default

// Module 15939 (getStreamURL)
import Constants from "Constants" /* 2151 */;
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
