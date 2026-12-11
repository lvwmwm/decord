// Module ID: 15816
// Function ID: 15817
// Name: getStreamURL
// Dependencies: [2150, 2]
// Exports: default

// Module 15816 (getStreamURL)
import Constants from "Constants" /* 2150 */;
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
