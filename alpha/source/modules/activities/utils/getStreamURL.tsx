// Module ID: 15937
// Function ID: 15938
// Name: getStreamURL
// Dependencies: [2151, 2]
// Exports: default

// Module 15937 (getStreamURL)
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
