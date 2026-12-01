import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {afterAll,beforeAll,test,vi} from 'vitest';
import {noteHtmlToPlain,sanitizeNoteHtml,validNoteImageSrc} from '../generated/notes.mjs';

let dom;
beforeAll(()=>{
 dom=new JSDOM();
 vi.stubGlobal('document',dom.window.document);
 vi.stubGlobal('Node',dom.window.Node);
});
afterAll(()=>{
 vi.unstubAllGlobals();
 dom.window.close();
});

const png='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAAB';
const jpeg=bytes=>'data:image/jpeg;base64,'+Buffer.from(bytes).toString('base64');
const webp=bytes=>'data:image/webp;base64,'+Buffer.from(bytes).toString('base64');

test('notes preserve allowed HTML and text, stripping input attributes and comments',()=>{
 const plain='<h1>Tytuł</h1><div><strong>A</strong> <em>B</em><u>C</u><br><i>D</i></div>';
 const input='<h1 class="heading">Tytuł</h1><!-- komentarz --><div style="color:red"><strong>A</strong> <em>B</em><span><u>C</u></span><br><i>D</i></div>';
 assert.equal(sanitizeNoteHtml(input),plain);
 assert.equal(sanitizeNoteHtml(null),'');
});

test('notes discard ignored elements and whole foreign namespaces',()=>{
 const input='<p>A<script>ukryte</script><style>ukryte</style><svg><foreignObject><p>ukryte</p></foreignObject></svg><math><mtext>ukryte</mtext></math><iframe>ukryte</iframe><button>ukryte</button><a href="/test">B</a>C</p>';
 assert.equal(sanitizeNoteHtml(input),'<p>ABC</p>');
});

test('notes keep only approved image attributes and omit an external image',()=>{
 const input=`<img src="${png}" alt="nadpisz" width="1" onerror="test"><img src="https://example.test/image.png">`;
 assert.equal(sanitizeNoteHtml(input),`<img src="${png}" alt="Ilustracja notatki" loading="lazy">`);
});

test('plain text preserves line breaks, list markers and image placeholder',()=>{
 const html=`<h2>Rozdział</h2><p>A<br>B</p><ol><li>C</li><li><b>D</b></li></ol><img src="${png}"><blockquote>E</blockquote>`;
 assert.equal(noteHtmlToPlain(html),'Rozdział\n\nA\nB\n\n• C\n• D\n\n[obraz]\nE');
});

test('notes distinguish JPEG and WebP by signature and reject truncated payloads',()=>{
 assert.equal(validNoteImageSrc(jpeg([255,216,0,0,0,0,0,0,0,0,0,0])),true);
 assert.equal(validNoteImageSrc(jpeg([0,216,0,0,0,0,0,0,0,0,0,0])),false);
 assert.equal(validNoteImageSrc(jpeg([255,0,0,0,0,0,0,0,0,0,0,0])),false);
 assert.equal(validNoteImageSrc(jpeg([255,216])),false);
 assert.equal(validNoteImageSrc(webp('RIFF0000WEBP')),true);
 assert.equal(validNoteImageSrc(webp('NOPE0000WEBP')),false);
 assert.equal(validNoteImageSrc(webp('RIFF0000NOPE')),false);
});
