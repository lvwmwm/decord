// Module ID: 9004
// Function ID: 9005
// Dependencies: [9005, 9009, 9013, 9008, 9028, 9021, 9030, 9019, 9020, 9031]

// Module 9004
import nitroFetch from "nitroFetch" /* 9005 */;
import NitroRequest from "NitroRequest" /* 9008 */;
import NitroHeaders from "NitroHeaders" /* 9009 */;
import _mod9013 from "module_9013" /* 9013 */;
import NetworkInspector from "NetworkInspector" /* 9019 */;
import generateCurl from "generateCurl" /* 9020 */;
import hybridObject from "hybridObject" /* 9021 */;
import NitroXMLHttpRequest from "NitroXMLHttpRequest" /* 9028 */;
import _mod9030 from "module_9030" /* 9030 */;
import _asyncToGenerator from "_asyncToGenerator" /* 9031 */;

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
export const Response = _mod9013.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = NitroXMLHttpRequest.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9030.registerTokenRefresh;
export const clearTokenRefresh = _mod9030.clearTokenRefresh;
export const callRefreshEndpoint = _mod9030.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9030.getStoredTokenRefreshConfig;
export const getNestedField = _mod9030.getNestedField;
export const applyTemplate = _mod9030.applyTemplate;
export { NetworkInspector_export as NetworkInspector };
export { generateCurl_export as generateCurl };
export const profileFetch = _asyncToGenerator.profileFetch;
