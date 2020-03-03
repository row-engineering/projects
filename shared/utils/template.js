/*************************************** USAGE ***************************************
 * 
 * Use this template engine to write HTML templates with JS in them!
 *  - if outputting a string: 
 *      <% this.city %>
 *      <% template(Templates.socialBtn, this.social[i]) %>
 *  - if containing logic, variable assignment, or any other JS that isn't meant to be printed:
 *      <%= for (var i = 0, l = this.social.length; i < l; i++) { %>
 *      <%= } %>
 *      <%= var counter = 1; %>
 * 
 * Important Notes!
 *  - data passed to this function needs to be referenced using `this`
 *      e.g. if data = {city: 'Doha', country: 'Qatar'} then reference with <% this.city %>
 *  - remember JS written in these templates does not get transpiled, so whatever you put in there needs to be compatible with all our browsers
 *  - there is no syntax-checking, etc. forgetting a semicolon or a closing curly brace will break things. on the bright side, it'll break very
 *    visibly, so you probably won't accidentally deploy the broken thing to production!
 * 
 * EXAMPLE USAGE
 * 
 * // templates.js //
 * 
 * window.Templates = {}    <--- necessary if you want nested templates
 * 
 * Templates.socialBtn = `
 *  <a href="<% this.link %>" alt="Share via <% this.platform %>" class="share-btns__btn" target="_blank"></a>
 * `
 * Templates.socialBtns = `
 *  <ul class="share-btns">
 *    <%= for (var i = 0, l = this.social.length; i < l; i++) { %>
 *      <% template(Templates.socialBtn, this.social[i]) %>           <--- this is why you need window.Templates...and also window.template
 *    <%= } %>
 *  </ul>
 * `
 * 
 * // main.js //
 * 
 * const socialBtns = {social: [{link: '...', platform: 'Twitter'}, {link: '...', platform: 'Weibo'}, ...]}
 * document.querySelector('.social-btns').innerHTML = template(Templates.socialBtns, socialBtns)
 * 
 * ---------------
 * 
 * Adapted from:
 * https://krasimirtsonev.com/blog/article/Javascript-template-engine-in-just-20-line
 * 
 * ---------------
 * 
 * @param {string} html   template string
 * @param {object} data   data object
 * 
 * @returns {string}      string of html with all the logic parsed & the variables swapped out
 * 
*/

window.template = function(html, data) {
  const regex = /<%=?([^%>]+)?%>/g
  let code = 'var r=[];\n'
  let cursor = 0
  let match

  const add = (line, js, exec) => {
    if (js) {
      code += (exec ? line : 'r.push(' + line + ');\n')
    } else {
      code += (line !== '' ? 'r.push("' + line.replace(/"/g, '\\"') + '");\n' : '')
    }
    return add;
  }

  while (match = regex.exec(html)) {
    const exec = match[0].indexOf('<%=') === 0
    add(html.slice(cursor, match.index))(match[1], true, exec)
    cursor = match.index + match[0].length
  }
  add(html.substr(cursor, html.length - cursor))
  code += 'return r.join("");'
  
  return new Function(code.replace(/[\r\t\n]/g, '')).apply(data)
}