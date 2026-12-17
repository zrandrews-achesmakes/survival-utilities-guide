"use strict";
const colors={red:'#ed5247',orange:'#f89132',yellow:'#ffd64c',blue:'#4f63c5',light_blue:'#62c6ed',cyan:'#2ea7b5',pink:'#fb99bb',magenta:'#d356d6',purple:'#914edc',lime:'#94cf3d',green:'#628338',white:'#f2f2e6',gray:'#6b747a',light_gray:'#a1a49b',brown:'#935d41',black:'#30343f'};
const shape=(c,d)=>'<path fill="'+c+'" d="'+d+'"/>';
const svg=s=>'<svg aria-hidden="true" viewBox="0 0 16 16" shape-rendering="crispEdges">'+s+'</svg>';
function picture(file){return '<img src="assets/'+file+'.png" alt="" draggable="false">'}
function box(top,left,right,low=false){
 return '<span class="box '+(low?'slab':'')+'"><i style="background:'+top+'"></i><i style="background:'+left+'"></i><i style="background:'+right+'"></i></span>'
}
const stone=shape('#b7c4d0','M2 5h4v-2h5v2h3v7h-3v2H5v-2H2Z')+shape('#72818f','M3 9h4v2h6v1h-3v1H5v-2H3Z');
function art(k){
 if(k.includes(':'))k=k.split(':')[1];
 if(k==='xp_storage')return '<span class="tank box"><i></i><i></i><i></i></span>';
 if(k==='glass')return '<span class="glass box"><i></i><i></i><i></i></span>';
 if(k.endsWith('_bed')){
  const c=colors[k.replace('_private','').slice(0,-4)];
  return svg(shape('#663e23','M1 6h14v7h-2v-2H3v2H1z')+shape('#ce9252','M1 9h14v2H1z')+shape(c,'M1 7h2V5h10v1h2v4H1z')+shape('#fff4db','M2 7h1V5h4v3H2z')+shape('#ffffff65','M7 5h6v2H7z')+(k.includes('private')?shape('#b88044','M0 3h2v8H0zM2 3h2v2H2z'):''))
 }
 if(k.endsWith('uncrafter')||k.endsWith('xp_recycler')||['hot_deposit','recipe_storage','unenchanter'].includes(k)){
  const url=f=>'url(assets/'+k+'_'+f+'.png) top left/100% auto no-repeat';
  return box(url('top'),url('side'),url('side'))
 }
 if(k.endsWith('slab')){
  const t=({dirt_slab:'#ae7853',grass_slab:'#81bf4b',farmland_slab:'repeating-linear-gradient(90deg,#714129 0 12%,#45211e 12% 25%)',dirt_path_slab:'#d3ab62'})[k];
  return box(t,'#9d6746','#70452e',true)
 }
 if(k==='mob_head')return svg(shape('#d6d9d3','M2 2H14V13H11V15H5V13H2Z')+shape('#30313c','M3 6h4v3H3zm6 0h4v3H9zM7 9h2v2H7zm-2 3h1v3H5zm3 0h1v3H8zm3 0h1v3h-1z'));
 if(k==='lantern_light')return picture('miners_lantern');
 if(k==='multiblock_pickaxe')return picture('quarry_pickaxe');
 if(k==='excavator_shovel')return picture('deep_digger');
 if(k==='diamond_harvester_hoe'||['iron_omni_tool','iron_quarry_pickaxe','iron_deep_digger'].includes(k))return '<img data-variant="'+k+'" src="assets/'+k.slice(k.indexOf('_')+1)+'.png" alt="">';
 if(catalog[k]||k.startsWith('home_charm_'))return picture(k);
 const shaft=shape('#693513','M1 13L12 2L14 4L3 15H1Z')+shape('#e2a860','M1 13L12 2L13 3L2 14Z');
 if(k==='stick')return svg(shaft);
 if(/_(axe|hoe|shovel|pickaxe)$/.test(k)){
  const c=k.startsWith('diamond')?'#39e2db':'#c5d8e1';
  const pattern={pickaxe:'M4 1H10V3H12V5H14V7H15V13H13V9H11V7H9V5H7V4H4Z',axe:'M6 1H11V3H13V5H15V9H10V7H8V5H6Z',shovel:'M9 2H11V1H15V6H13V8H9V6H8V4H9Z',hoe:'M4 1H10V3H13V6H10V5H8V3H4Z'}[k.split('_')[1]];
  return svg(shaft+shape(c,pattern)+shape('#fff9','M7 1H10V2H7ZM11 3H13V4H11Z'))
 }
 if(k.endsWith('ingot')){
  const c={iron_ingot:'#b4c4ce',gold_ingot:'#ffc23f',netherite_ingot:'#75656d'}[k];
  return svg(shape(c,'M1 8L10 3L15 5V9L6 14L1 12Z')+shape('#ffffff78','M1 8L10 3L15 5L6 10Z')+shape('#0004','M6 10L15 5V9L6 14Z'))
 }
 const blocks={redstone_block:['#ff5550','#d52025','#9c1824'],dirt:['#bb8658','#986445','#69442f'],planks:['#edc388','#c89655','#956638'],cobblestone:['#b6c0bf','#899594','#525f65'],obsidian:['#54406f','#33264f','#231933'],stone_button:['#b7bec3','#98a2aa','#727e84']};
 if(blocks[k])return box(...blocks[k],k==='stone_button');
 const marks={
 diamond:shape('#11a39d','M3 4H5V2H11V4H13V6H15V10H13V12H11V14H5V12H3V10H1V6H3Z')+shape('#44ede2','M3 6H5V4H11V6H13V10H11V12H5V10H3Z')+shape('#efffff','M3 6H5V4H9V6H6V9H3Z'),
 compass:shape('#b5c7d1','M3 3H13V5H15V11H13V13H3V11H1V5H3Z')+shape('#202839','M4 5H12V7H14V10H12V11H4V10H2V7H4Z')+shape('#ff5248','M5 2L10 8H7Z')+shape('#fff','M11 13L7 8H10Z'),
 book:shape('#853d23','M1 6L10 1L15 5V10L6 15L1 11Z')+shape('#df8954','M1 6L10 1L15 5L6 11Z')+shape('#ffedc9','M6 11L15 6V9L6 14Z'),
 paper:shape('#eaf3f3','M0 7L10 1L16 9L6 15Z')+shape('#adbfc5','M6 13L15 7L16 9L6 15Z'),
 torch:shaft+shape('#ff9529','M8 1H14V7H8Z')+shape('#fff39a','M9 0H13V4H9Z'),
 signs:shape('#dca465','M1 2H15V10H9V15H7V10H1Z')+shape('#925d31','M3 4H13V5H3ZM4 7H12V8H4Z'),
 leather:shape('#d37e42','M2 2H6V4H10V2H14V6H12V11H14V14H10V12H6V14H2V10H4V6H2Z')+shape('#84442e','M5 6H11V10H5Z'),
 string:'<path d="M1 14H4V9H7V5H12V10H4V3H14V12H8" fill="none" stroke="#e5e7ea" stroke-width="1.5"/>',
 wheat_seeds:shape('#9cd742','M1 11H4V14H1ZM4 5H7V8H4ZM8 9H11V12H8ZM11 2H14V5H11Z')+shape('#ebff90','M2 4H4V6H2ZM11 6H13V8H11ZM6 12H8V14H6Z'),
 hopper:shape('#7e8896','M1 2H15V6H13V9H11V11H9V15H6V11H4V9H3V6H1Z')+shape('#242d40','M2 3H14V5H2Z')+shape('#afb7c7','M3 6H5V9H3Z'),
 chest:shape('#bf7329','M1 3H15V14H1Z')+shape('#ffc86b','M2 4H14V7H2Z')+shape('#4a2a1e','M1 7H15V9H1Z')+shape('#e5eeef','M7 7H9V11H7Z'),
 furnace:stone+shape('#242833','M4 6H12V8H4ZM5 9H11V12H5Z'),
 grindstone:shape('#a96634','M2 6H5V15H2ZM11 6H14V15H11Z')+stone+shape('#565e70','M6 6H10V10H6Z'),
 crafting_table:shape('#b26936','M1 2H15V15H1Z')+shape('#edb165','M2 3H14V9H2ZM3 10H7V14H3ZM10 10H13V14H10Z')+shape('#70411b','M5 3H6V9H5ZM10 3H11V9H10ZM2 5H14V6H2Z')
 };
 if(marks[k])return svg(marks[k]);
 const gem={ender_pearl:'#27c0aa',ender_eye:'#c3da6b',popped_chorus_fruit:'#e0bdde',lapis_lazuli:'#417bfd',redstone:'#ff4138',glowstone_dust:'#ffc338'}[k];
 if(!gem)throw new Error('Missing icon for '+k);
 const powder=k==='redstone'||k==='glowstone_dust';
 return svg(shape(gem,powder?'M1 10H3V8H6V5H10V7H12V9H15V13H1ZM3 3H5V5H3Z':'M5 1H11V3H13V5H15V11H13V13H11V15H5V13H3V11H1V5H3V3H5Z')+shape('#0004',powder?'M2 11H14V13H2Z':'M11 4H13V12H11V13H5V11H10V9H11Z')+shape('#fff9',powder?'M5 9H8V11H5ZM8 6H10V8H8Z':'M4 4H8V6H6V8H4Z')+(k==='ender_eye'?shape('#186663','M5 5H11V11H5Z')+shape('#142f31','M7 4H9V12H7Z'):''));
}
function icon(k){return '<span aria-hidden="true" class="icon">'+art(k)+'</span>'}
const iconCache={};
async function variants(){
 async function pixels(name){
  const img=new Image();img.src='assets/'+name+'.png';await img.decode();
  const canvas=document.createElement('canvas');canvas.width=img.width;canvas.height=img.height;
  const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0);
  const data=ctx.getImageData(0,0,img.width,img.height);
  return {ctx,data,pix:new Uint32Array(data.data.buffer)}
 }
 for(const [mat,tools] of [['iron',['omni_tool','quarry_pickaxe','deep_digger']],['diamond',['harvester_hoe']]]){
  const [key,palette]=await Promise.all([pixels(mat+'_key'),pixels(mat)]);
  for(const tool of tools){
   const {ctx,data,pix}=await pixels(tool);
   for(let i=0;i<pix.length;i++){const n=key.pix.indexOf(pix[i]);if(n>=0)pix[i]=palette.pix[n]}
   ctx.putImageData(data,0,0);
   iconCache[mat+'_'+tool]=ctx.canvas.toDataURL();
  }
 }
 applyVariants()
}
function applyVariants(){for(const img of document.querySelectorAll('img[data-variant]'))if(iconCache[img.dataset.variant])img.src=iconCache[img.dataset.variant]}
