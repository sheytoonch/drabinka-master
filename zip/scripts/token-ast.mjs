import {parse as parseJavaScript} from '@babel/parser';
import {parse as parseCss} from 'postcss';

const readers={
 dmCssLength:/^(?:0|[-+]?(?:\d+(?:\.\d*)?|\.\d+)px)$/i,
 dmCssNumber:/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/,
 dmCssTime:/^\d+(?:\.\d+)?ms$/,
 dmCssText:null
};
const variable=/^var\(\s*(--[\w-]+)\s*\)$/;
const references=/var\(\s*(--[\w-]+)/g;
const dimensions=/(?<![\w.-])(?:\d+(?:\.\d*)?|\.\d+)([a-z]+|%)(?![\w-])/gi;

function walk(node,visit){
 if(!node?.type)return;
 visit(node);
 for(const child of Object.values(node)){
  if(Array.isArray(child)){for(const item of child)walk(item,visit);}
  else if(child?.type)walk(child,visit);
 }
}

function tokenNames(node){
 if(node?.type==='StringLiteral')return [node.value];
 if(node?.type==='ConditionalExpression')return [...tokenNames(node.consequent),...tokenNames(node.alternate)];
 return [];
}

export function tokenAstIssues(css,js){
 const issues=[],definitions=new Map(),scopes=new Map();
 parseCss(css).walkDecls(/^--/,declaration=>{
  const {prop,value,parent}=declaration;
  const values=definitions.get(prop)||[];
  values.push(value.trim());definitions.set(prop,values);
  const key=[];
  for(let node=parent;node&&node.type!=='root';node=node.parent)key.unshift(node.type==='rule'?node.selector:'@'+node.name+' '+node.params);
  const scope=JSON.stringify(key),roles=scopes.get(scope)||new Map();
  // A fallback declaration does not form a second edge in the cascade.
  const important=declaration.important===true;
  if(important||!roles.get(prop)?.important)roles.set(prop,{value,important});
  scopes.set(scope,roles);
 });
 for(const [scope,roles] of scopes){
  const active=new Set(),checked=new Set();
  function visit(name){
   if(active.has(name)){issues.push({kind:'scoped-token-cycle',name,scope});return;}
   if(checked.has(name)||!roles.has(name))return;
   active.add(name);
   for(const match of roles.get(name).value.matchAll(references))visit(match[1]);
   active.delete(name);checked.add(name);
  }
  for(const name of roles.keys())visit(name);
 }
 const checkedReaders=new Set();
 function checkRole(reader,name,active=new Set()){
  if(active.has(name))return;
  const values=definitions.get(name);
  if(!values){issues.push({kind:'unknown-token-reader-role',reader,name});return;}
  const unit=readers[reader];
  if(!unit)return;
  active.add(name);
  for(const value of new Set(values)){
   const alias=variable.exec(value);
   if(alias){checkRole(reader,alias[1],active);continue;}
   if(reader==='dmCssLength'&&/^(?:calc|min|max|clamp)\(/.test(value)){
    if([...value.matchAll(dimensions)].some(match=>match[1].toLowerCase()!=='px')){
     issues.push({kind:'wrong-token-reader-unit',reader,name,value});
    }
    // The resulting length and context-sensitive substitutions are exercised in Chromium.
    continue;
   }
   if(/^(?:var\(|inherit$|unset$|revert(?:-layer)?$)/.test(value))continue;
   if(!unit.test(value))issues.push({kind:'wrong-token-reader-unit',reader,name,value});
  }
  active.delete(name);
 }
 walk(parseJavaScript(js,{sourceType:'script'}),node=>{
  if(node.type==='BinaryExpression'&&node.operator==='+'&&node.right.type==='StringLiteral'&&node.right.value==='px'&&node.left.type==='NumericLiteral'&&node.left.value!==0){
   issues.push({kind:'generated-numeric-px',value:node.left.value,line:node.loc.start.line});
  }
  if(node.type==='TemplateLiteral'){
   node.expressions.forEach((expression,index)=>{
    if(expression.type==='NumericLiteral'&&expression.value!==0&&/^px\b/.test(node.quasis[index+1].value.cooked)){
     issues.push({kind:'generated-numeric-px',value:expression.value,line:expression.loc.start.line});
    }
   });
  }
  if(node.type!=='CallExpression')return;
  const reader=node.callee.name;
  if(Object.hasOwn(readers,reader)){
   for(const name of tokenNames(node.arguments[0])){
    const key=reader+':'+name;
    if(!checkedReaders.has(key)){checkRole(reader,name);checkedReaders.add(key);}
   }
  }
  if(node.callee.type!=='MemberExpression'||node.callee.computed||node.callee.property.name!=='animate')return;
  const options=node.arguments[1];
  const duration=options?.type==='ObjectExpression'
   ?options.properties.find(property=>property.key?.name==='duration'||property.key?.value==='duration')?.value
   :options;
  if(duration?.type==='NumericLiteral'&&duration.value!==0){
   issues.push({kind:'generated-animation-duration',value:duration.value,line:node.loc.start.line});
  }
 });
 return issues;
}
