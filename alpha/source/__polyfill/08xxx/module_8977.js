// Module ID: 8977
// Function ID: 8978
// Dependencies: [8978, 8982, 8986, 8981, 9001, 8994, 9003, 8992, 8993, 9004]

// Module 8977
import nitroFetch from "nitroFetch" /* 8978 */;
import NitroRequest from "NitroRequest" /* 8981 */;
import NitroHeaders from "NitroHeaders" /* 8982 */;
import _mod8986 from "module_8986" /* 8986 */;
import NetworkInspector from "NetworkInspector" /* 8992 */;
import generateCurl from "generateCurl" /* 8993 */;
import hybridObject from "hybridObject" /* 8994 */;
import NitroXMLHttpRequest from "NitroXMLHttpRequest" /* 9001 */;
import _mod9003 from "module_9003" /* 9003 */;
import _asyncToGenerator from "_asyncToGenerator" /* 9004 */;

const NetworkInspector_export = NetworkInspector.NetworkInspector;
const generateCurl_export = generateCurl.generateCurl;

export const fetch = nitroFetch.nitroFetch;
export const nitroFetchOnWorklet = nitroFetch.nitroFetchOnWorklet;
export const prefetch = nitroFetch.prefetch;
export const prefetchOnAppStart = nitroFetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = nitroFetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = nitroFetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = nitroFetch.__readAutoPrefetchQueue;
export const Headers = NitroHeaders.NitroHeaders;
export const Response = _mod8986.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = NitroXMLHttpRequest.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9003.registerTokenRefresh;
export const clearTokenRefresh = _mod9003.clearTokenRefresh;
export const callRefreshEndpoint = _mod9003.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9003.getStoredTokenRefreshConfig;
export const getNestedField = _mod9003.getNestedField;
export const applyTemplate = _mod9003.applyTemplate;
export { NetworkInspector_export as NetworkInspector };
export { generateCurl_export as generateCurl };
export const profileFetch = _asyncToGenerator.profileFetch;
