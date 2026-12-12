function e(e){if(e.matches(`
    [hidden], [inert], [aria-hidden="true"], .visually-hidden, .code-block__toolbar, .code-block__error,
    script, style, template, noscript, iframe, svg, math, dialog, form, button:not(.article-image-trigger),
    input, textarea, select, [role="tablist"], [data-mermaid-source], [data-mermaid-status]
  `))return!1;let t=getComputedStyle(e);return t.display!==`none`&&t.visibility===`visible`&&t.opacity!==`0`&&t.contentVisibility!==`hidden`}function t(e){if(!e||/[\r\n\\]/u.test(e))return``;try{let t=new URL(e,location.href);return![`http:`,`https:`].includes(t.protocol)||t.username||t.password||/\/(?:@fs|Users|home|private|var|tmp)\/|file:\/\//iu.test(decodeURIComponent(t.pathname+t.search))?``:t.href.replaceAll(`(`,`%28`).replaceAll(`)`,`%29`)}catch{return``}}function n(e){return e.replace(/\s+/gu,` `).replace(/[\\`*_\[\]~]/gu,`\\$&`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}function r(e,t){let n=e.match(/`+/gu)??[],r="`".repeat(n.reduce((e,t)=>Math.max(e,t.length+1),t===void 0?1:3));if(t!==void 0)return`\n\n${r}${/^[a-z0-9_+.-]+$/iu.test(t)?t:``}\n${e.replace(/\n$/u,``)}\n${r}\n\n`;let i=e.startsWith("`")||e.endsWith("`")?` `:``;return`${r}${i}${e}${i}${r}`}function i(t,r=!1){let o=``,s=t.matches(`details:not([open])`);for(let c of t.childNodes)if(!(s&&!(c instanceof HTMLElement&&c.matches(`summary`)))){if(c.nodeType===Node.TEXT_NODE){let e=c.textContent??``;if(!r&&!e.trim()&&o.endsWith(`

`))continue;o+=r?e:n(e)}else if(c instanceof Element&&e(c)){let e=r?i(c,!0):a(c);!r&&e.startsWith(`

`)&&(o=o.trimEnd()),o+=e}}return o}function a(a){let o=a.tagName;if(o===`BR`)return`  
`;if(o===`HR`)return`

---

`;if(o===`IMG`){let e=n(a.getAttribute(`alt`)??``),r=t(a.getAttribute(`src`));return r?`![${e}](${r})`:e}if(o===`PRE`){let e=a.getAttribute(`data-language`)??a.querySelector(`code`)?.className.match(/language-([\w+.-]+)/u)?.[1]??``;return r(i(a,!0),e)}if(o===`CODE`)return r(i(a,!0));if(o===`OL`||o===`UL`){let t=a instanceof HTMLOListElement?a.start:1;return`

`+Array.from(a.children).filter(t=>t.matches(`li`)&&e(t)).map((e,n)=>{let r=o===`OL`?`${t+n}. `:`- `;return r+i(e).trim().replaceAll(`
`,`
`+` `.repeat(r.length))}).join(`
`)+`

`}if(a instanceof HTMLTableElement){let t=Array.from(a.rows).filter(t=>e(t)&&e(t.parentElement)).map(t=>Array.from(t.cells).filter(e).map(e=>i(e).trim().replace(/\s*\n+\s*/gu,` `).replaceAll(`|`,`\\|`)));return t[0]?.length?(t.splice(1,0,t[0].map(()=>`---`)),`

`+t.map(e=>`| `+e.join(` | `)+` |`).join(`
`)+`

`):``}let s=i(a);if(!s.trim())return``;if(/^H[1-6]$/u.test(o))return`\n\n${`#`.repeat(Number(o[1]))} ${s.trim()}\n\n`;if(o===`A`){let e=t(a.getAttribute(`href`));return e?`[${s}](${e})`:s}return o===`STRONG`||o===`B`?`**${s}**`:o===`EM`||o===`I`?`*${s}*`:o===`DEL`||o===`S`?`~~${s}~~`:o===`BLOCKQUOTE`?`

> `+s.trim().replaceAll(`
`,`
> `)+`

`:[`P`,`FIGCAPTION`,`SUMMARY`].includes(o)?`\n\n${s.trim()}\n\n`:s}function o(e){return i(e).trim()}export{o as articleMarkdown};