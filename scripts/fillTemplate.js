// Puts a rendered page (language, head tags, HTML, data block) into the index.html template.
export function fillTemplate(template, page) {
  return template
    .replace('%LANG%', page.lang === 'hi' ? 'hi' : 'en')
    .replace('<!--head-->', page.head)
    .replace('<!--app-->', page.html)
    .replace('<!--data-->', page.data);
}
