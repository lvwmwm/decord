// Module ID: 9170
// Function ID: 9171
// Dependencies: [9160, 5560, 9156, 9171]

// Module 9170
import normalizeColor from "normalizeColor" /* 9156 */;
import _mod9160 from "module_9160" /* 9160 */;
import _mod9171 from "module_9171" /* 9171 */;
import "module_5560";
import module_5560_mod from "module_5560" /* 5560 */;

let items1;
let module_5560;
let obj2;
let oneOfType;
const items = ["phoneNumber", "link", "address", "calendarEvent", "none", "all"];
const obj = { autoCapitalize: module_5560.oneOf(["none", "sentences", "words", "characters"]), autoCompleteType: module_5560.oneOf(["cc-csc", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-number", "email", "name", "password", "postal-code", "street-address", "tel", "username", "off"]), autoCorrect: module_5560.bool, spellCheck: module_5560.bool, autoFocus: module_5560.bool, allowFontScaling: module_5560.bool, maxFontSizeMultiplier: module_5560.number, editable: module_5560.bool, keyboardType: module_5560.oneOf(["default", "email-address", "numeric", "phone-pad", "number-pad", "ascii-capable", "numbers-and-punctuation", "url", "name-phone-pad", "decimal-pad", "twitter", "web-search", "ascii-capable-number-pad", "visible-password"]), keyboardAppearance: module_5560.oneOf(["default", "light", "dark"]), returnKeyType: module_5560.oneOf(["done", "go", "next", "search", "send", "none", "previous", "default", "emergency-call", "google", "join", "route", "yahoo"]), returnKeyLabel: module_5560.string, maxLength: module_5560.number, numberOfLines: module_5560.number, disableFullscreenUI: module_5560.bool, enablesReturnKeyAutomatically: module_5560.bool, multiline: module_5560.bool, textBreakStrategy: module_5560.oneOf(["simple", "highQuality", "balanced"]), onBlur: module_5560.func, onFocus: module_5560.func, onChange: module_5560.func, onChangeText: module_5560.func, onContentSizeChange: module_5560.func, onTextInput: module_5560.func, onEndEditing: module_5560.func, onSelectionChange: module_5560.func, onSubmitEditing: module_5560.func, onKeyPress: module_5560.func, onLayout: module_5560.func, onScroll: module_5560.func, placeholder: module_5560.string, placeholderTextColor: normalizeColor, scrollEnabled: module_5560.bool, secureTextEntry: module_5560.bool, selectionColor: normalizeColor, selection: module_5560.shape(obj2), value: module_5560.string, defaultValue: module_5560.string, clearButtonMode: module_5560.oneOf(["never", "while-editing", "unless-editing", "always"]), clearTextOnFocus: module_5560.bool, selectTextOnFocus: module_5560.bool, blurOnSubmit: module_5560.bool, style: _mod9171.style, underlineColorAndroid: normalizeColor, inlineImageLeft: module_5560.string, inlineImagePadding: module_5560.number, rejectResponderTermination: module_5560.bool, dataDetectorTypes: oneOfType(items1), caretHidden: module_5560.bool, contextMenuHidden: module_5560.bool, inputAccessoryViewID: module_5560.string, textContentType: module_5560.oneOf(["none", "URL", "addressCity", "addressCityAndState", "addressState", "countryName", "creditCardNumber", "emailAddress", "familyName", "fullStreetAddress", "givenName", "jobTitle", "location", "middleName", "name", "namePrefix", "nameSuffix", "nickname", "organizationName", "postalCode", "streetAddressLine1", "streetAddressLine2", "sublocality", "telephoneNumber", "username", "password", "newPassword", "oneTimeCode"]), showSoftInputOnFocus: module_5560.bool };
const module_9160 = Object.assign(_mod9160);
module_5560 = module_5560_mod;
obj2 = { start: module_5560.number.isRequired, end: module_5560.number };
module_5560 = module_5560_mod;
oneOfType = module_5560.oneOfType;
module_5560 = module_5560_mod;
items1 = [module_5560.oneOf(items), ];
module_5560 = module_5560_mod;
const arrayOf = module_5560.arrayOf;
module_5560 = module_5560_mod;
items1[1] = arrayOf(module_5560.oneOf(items));
module_5560 = module_5560_mod;

export default obj;
