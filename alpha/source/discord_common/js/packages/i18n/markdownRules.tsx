// Module ID: 2075
// Function ID: 2076
// Name: markdownRules
// Dependencies: [2074, 2]

// Module 2075 (markdownRules)
import module_2074_mod from "module_2074" /* 2074 */;
import size from "module_2" /* 2 */;

let module_2074;
let obj2;
let obj3;
let obj4;
const newline = module_2074.defaultRules.newline;
const paragraph = module_2074.defaultRules.paragraph;
const url = module_2074.defaultRules.url;
const link = module_2074.defaultRules.link;
const strong = module_2074.defaultRules.strong;
const u = module_2074.defaultRules.u;
const br = module_2074.defaultRules.br;
const em = module_2074.defaultRules.em;
const image = module_2074.defaultRules.image;
const text = module_2074.defaultRules.text;
let obj = { newline, paragraph, url, link: obj2, strong, u, br, em, image, hook: obj3, noparse: obj4, text };
obj2 = {
  parse(arg0, arg1, context) {
    const parsed = link.parse(arg0, arg1, context);
    parsed.context = context.context;
    return parsed;
  }
};
const merged = Object.assign(link);
obj3 = {
  order: text.order,
  match: module_2074.inlineRegex(/^\$\[(.*?)\]\((\w+)\)/),
  parse(arg0, fn, render) {
    const obj = { render: render.context[arg0[2]], content: fn(arg0[1], render) };
    return obj;
  },
  react(render, fn, key) {
    return render.render(fn(render.content, key), key.key);
  }
};
module_2074 = module_2074_mod;
obj4 = {
  order: text.order,
  match: module_2074.inlineRegex(/^!!(\d+?)!!/),
  parse(arg0, arg1, arg2) {
    let content = str;
    if (typeof arg2.unsafeContext[arg0[1]] !== "string") {
      let str2 = "";
      if (null != arg2.unsafeContext[arg0[1]]) {
        str2 = str.toString();
      }
      content = str2;
    }
    return { type: "text", content };
  },
  react(content) {
    return content.content;
  }
};
module_2074 = module_2074_mod;
const result = size.fileFinishedImporting("../discord_common/js/packages/i18n/markdownRules.tsx");

export const rules = obj;
