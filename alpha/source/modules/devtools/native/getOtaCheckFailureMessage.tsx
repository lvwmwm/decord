// Module ID: 18108
// Function ID: 18109
// Name: getOtaCheckFailureMessage
// Dependencies: [1114, 2]
// Exports: default

// Module 18108 (getOtaCheckFailureMessage)
import intl5 from "intl" /* 1114 */;
import size from "module_2" /* 2 */;

let statusCode, url;

const result = size.fileFinishedImporting("modules/devtools/native/getOtaCheckFailureMessage.tsx");

export default function getOtaCheckFailureMessage(arr) {
  const found = arr.find((type) => "OtaCheckAttempt" === type.type && "failure" === type.result);
  if (null == found) {
    return null;
  } else {
    const found1 = arr.filter((type) => "OtaAssetDownloadAttempt" === type.type);
    const found2 = found1.filter((url) => {
      url = url.url;
      let tmp = "failure" === url.result;
      if (tmp) {
        tmp = !found1.some((item) => "success" === item.result && item.url === url);
      }
      return tmp;
    });
    if (found2.some((statusCode) => {
      statusCode = statusCode.statusCode;
      return statusCode >= 500 && statusCode < 600;
    })) {
      const intl4 = intl5.intl;
      return intl4.string(intl5.t.Bm7DFg);
    } else {
      const items = [found];
      HermesBuiltin.arraySpread(items, found2, 1);
      const found3 = items.find((error) => null != error.error && "" !== error.error);
      let str;
      if (found3 != null) {
        str = found3.error;
      }
      if (str == null) {
        str = "";
      }
      if (str.includes("SocketTimeoutException")) {
        const intl3 = intl5.intl;
        str = intl3.string(intl5.t.kEzA9E);
      } else {
        const obj = /SSL\w*Exception|CertPathValidatorException|CertificateException/;
        if (obj.test(str)) {
          const intl2 = intl5.intl;
          str = intl2.string(intl5.t.tumMRx);
        } else if ("" === str) {
          const intl = intl5.intl;
          str = intl.string(intl5.t.VQeOps);
        }
      }
      return str;
    }
  }
};
