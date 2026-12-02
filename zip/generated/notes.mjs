// Generated verbatim sections from HTML SHA256 7c140481d3ac8fab7f8971b814e8a2d4fd36e6eb2513b36019b8d3d0309ed3b0; adapters supply dependencies. DO NOT EDIT.
const NOTE_IMAGE_MAX_BYTES = 40 * 1024;
const NOTE_IMAGE_MAX_EDGE = 960;
const NOTE_IMAGE_MAX_URL_LENGTH = Math.ceil(NOTE_IMAGE_MAX_BYTES * 4 / 3) + 130;
function validNoteImageSrc(src){
 if(typeof src!=='string'||src.length>NOTE_IMAGE_MAX_URL_LENGTH)return false;
 const match=/^data:image\/(webp|jpeg|png);base64,([a-zA-Z0-9+/]+={0,2})$/.exec(src);
 if(!match||match[2].length%4!==0)return false;
 try{
  const bytes=atob(match[2]);if(bytes.length>NOTE_IMAGE_MAX_BYTES||bytes.length<12)return false;
  if(match[1]==='png'){
   if(!bytes.startsWith('\x89PNG\r\n\x1a\n')||bytes.length<24)return false;
   const dim=pos=>(bytes.charCodeAt(pos)*16777216+bytes.charCodeAt(pos+1)*65536+bytes.charCodeAt(pos+2)*256+bytes.charCodeAt(pos+3));
   if(dim(16)>NOTE_IMAGE_MAX_EDGE||dim(20)>NOTE_IMAGE_MAX_EDGE)return false;
  } else if(match[1]==='jpeg'){if(bytes.charCodeAt(0)!==255||bytes.charCodeAt(1)!==216)return false}
  else if(!bytes.startsWith('RIFF')||bytes.slice(8,12)!=='WEBP')return false;
  return true;
 }catch{return false}
}
function sanitizeNoteHtml(raw){
 const template=document.createElement('template');template.innerHTML=String(raw||'');
 const allowed=new Set(['P','DIV','BR','H1','H2','H3','STRONG','B','EM','I','U','UL','OL','LI','BLOCKQUOTE']);
 const ignored=new Set(['SCRIPT','STYLE','SVG','MATH','IFRAME','OBJECT','EMBED','FORM','INPUT','BUTTON','TEXTAREA','VIDEO','AUDIO','META','LINK']);
 const output=document.createElement('div');
 function copyNode(node){
  if(node.nodeType===Node.TEXT_NODE)return document.createTextNode(node.nodeValue);
  // Nie kopiuj żadnego poddrzewa spoza przestrzeni nazw HTML (SVG, MathML).
  if(node.nodeType!==Node.ELEMENT_NODE||node.namespaceURI!=='http://www.w3.org/1999/xhtml'||ignored.has(node.tagName))return null;
  if(node.tagName==='IMG'){
   const src=node.getAttribute('src');
   if(!validNoteImageSrc(src))return null;
   const img=document.createElement('img');img.setAttribute('src',src);img.setAttribute('alt','Ilustracja notatki');img.setAttribute('loading','lazy');
   return img;
  }
  const el=allowed.has(node.tagName)?document.createElement(node.tagName.toLowerCase()):document.createDocumentFragment();
  for(const child of Array.from(node.childNodes)){const clean=copyNode(child);if(clean)el.appendChild(clean)}
  return el;
 }
 for(const child of Array.from(template.content.childNodes)){const clean=copyNode(child);if(clean)output.appendChild(clean)}
 return output.innerHTML;
}
function noteHtmlToPlain(html){
 const div=document.createElement('div');div.innerHTML=sanitizeNoteHtml(html);
 let result='';const blocks=new Set(['P','DIV','H1','H2','H3','UL','OL','BLOCKQUOTE']);
 function visit(node){
  if(node.nodeType===Node.TEXT_NODE){result+=node.nodeValue;return}
  if(node.nodeType!==Node.ELEMENT_NODE)return;
  if(node.tagName==='BR'){result+='\n';return}
  if(node.tagName==='IMG'){result+='[obraz]\n';return}
  if(node.tagName==='LI')result+='• ';
  for(const ch of Array.from(node.childNodes))visit(ch);
  if(node.tagName==='LI')result+='\n';
  else if(blocks.has(node.tagName))result+='\n\n';
 }
 for(const child of Array.from(div.childNodes))visit(child);
 return result.replace(/\n{3,}/g,'\n\n').trim();
}

export {validNoteImageSrc,sanitizeNoteHtml,noteHtmlToPlain};
