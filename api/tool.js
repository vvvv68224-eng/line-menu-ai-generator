const {current}=require('./_auth');
module.exports=async(req,res)=>{try{const u=await current(req);if(!u){res.statusCode=302;res.setHeader('Location','/');return res.end()}let html=require('./_site-data');
html=html.replace('value="${value}"', 'value="${String(value).replace(/&/g,\'&amp;\').replace(/"/g,\'&quot;\').replace(/</g,\'&lt;\').replace(/>/g,\'&gt;\')}"');
const ipadEnhancement=`<style>
/* iPad friendly: restrained cream interface and larger touch targets */
:root{--ink:#45443f;--muted:#74716a;--line:#e7e3db;--main:#777369;--soft:#f4f1e9}
body{background:#f7f6f2!important}
.wrap{max-width:1180px;padding:18px 20px 90px}
.hero{background:linear-gradient(120deg,#fffefa,#efede6)!important;padding:26px 30px}
.hero h1{font-size:clamp(26px,3vw,36px)}
.hero p{font-size:16px}
.card{border-radius:20px;padding:22px;margin-top:14px}
.template-card,.style-card{transition:box-shadow .15s,transform .15s}
.template-card.active,.style-card.active{border-color:#777369!important;box-shadow:0 0 0 3px #e9e5dc!important}
input,select,.btn,.chip{min-height:48px;font-size:17px}
select.wl-pick{width:100%;padding:12px 14px;border:1px solid #ddd9cf;border-radius:12px;background:#f7f5ef;color:#514f49;margin:5px 0 8px}
.wl-hint{display:block;font-size:13px;color:#817d73;margin-bottom:6px}
.primary,.chip.active{background:#777369!important}
#menuCanvas{background:#fff}
@media(min-width:700px) and (max-width:1100px){.template-grid{grid-template-columns:repeat(3,1fr)}.styles{grid-template-columns:repeat(2,1fr)}}
@media(max-width:680px){.wrap{padding:12px 12px 85px}.hero,.card{padding:17px}.hero h1{font-size:27px}.template-grid{grid-template-columns:repeat(2,1fr)}}
</style><script>
(function(){
const options={
industry:['教育／講師','親子／家庭','美容／身心','餐飲／食品','專業服務','個人品牌','零售／購物','健康／生活'],
audience:['家長','女性','上班族','學生','親子家庭','一般大眾','創業者','熟齡族群'],
colors:['米白＋奶茶','奶油白＋灰褐','粉膚＋米白','墨綠＋暖白','藍灰＋白','黑金','柔和紫＋白','自訂色系'],
brandStyle:['日系簡約','溫柔療癒','專業知性','高級精品','清新自然','活潑可愛','現代時尚'],
feeling:['簡約有質感','溫暖親切','專業可信賴','清新舒適','精緻優雅','活潑有趣']
};
for(const [id,values] of Object.entries(options)){
const input=document.getElementById(id);if(!input)continue;
const select=document.createElement('select');select.className='wl-pick';select.setAttribute('aria-label',id+' 快速選擇');
select.append(new Option('快速選擇（也可以在下方自行輸入）',''));
values.forEach(v=>select.append(new Option(v,v)));
select.addEventListener('change',()=>{if(select.value){input.value=select.value;input.dispatchEvent(new Event('input',{bubbles:true}))}});
input.parentNode.insertBefore(select,input);
}
const menuBox=document.getElementById('menus');
const menuOptions=['品牌介紹','課程介紹','立即預約','聯絡我們','最新消息','服務項目','加入官方 LINE','優惠活動','商品介紹','常見問題','門市資訊','學員專區','作品展示','線上報名','免費諮詢','會員專區'];
function enhanceMenus(){
if(!menuBox)return;
menuBox.querySelectorAll('input[id^="menu"]').forEach(input=>{
if(input.previousElementSibling?.classList.contains('wl-pick'))return;
const select=document.createElement('select');select.className='wl-pick';
select.append(new Option('選擇常用功能，或自行輸入',''));
menuOptions.forEach(v=>select.append(new Option(v,v)));
select.onchange=()=>{if(select.value){input.value=select.value;input.dispatchEvent(new Event('input',{bubbles:true}))}};
input.parentNode.insertBefore(select,input);
});
}
new MutationObserver(enhanceMenus).observe(menuBox||document.body,{childList:true,subtree:true});enhanceMenus();
const save=document.getElementById('saveMenu'),canvas=document.getElementById('menuCanvas');
if(save&&canvas){save.onclick=async()=>{
const msg=document.getElementById('drawMessage');
if(save.disabled)return;
try{
const blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('圖片產生失敗')),'image/png'));
const file=new File([blob],'旺林_LINE圖文選單_2500x1686.png',{type:'image/png'});
if(navigator.canShare&&navigator.canShare({files:[file]})&&navigator.share){
try{await navigator.share({files:[file],title:'旺林 LINE 圖文選單'});msg.textContent='已開啟分享選單，請選擇「儲存影像」或「儲存到檔案」。';return}catch(e){if(e.name==='AbortError')return}
}
const url=URL.createObjectURL(blob);
const a=document.createElement('a');a.href=url;a.download=file.name;document.body.appendChild(a);a.click();a.remove();
msg.textContent='PNG 已產生。iPad 若沒有直接下載，請長按圖片選「儲存到照片」，或使用 Safari 的分享功能。';
const preview=document.getElementById('wlSavePreview')||document.createElement('img');
preview.id='wlSavePreview';preview.alt='長按可儲存 PNG';preview.style.cssText='width:100%;margin-top:12px;border-radius:12px;display:block';
preview.src=url;canvas.insertAdjacentElement('afterend',preview);
}catch(e){msg.textContent='儲存 PNG 失敗：'+e.message}
};}
})();
</script>`;
html=html.replace('</body>',ipadEnhancement+'</body>');

// Mobile-first workflow: keep student edits when switching to AI apps.
const mobileFlow=`<style>
@media(max-width:680px){
html{scroll-padding-top:12px}
button,.btn,a[role="button"]{touch-action:manipulation}
.actions{gap:10px}
.actions .btn{min-height:50px;white-space:normal;line-height:1.35}
.copybox{max-height:220px;overflow:auto;font-size:12px}
#wlMobileGuide{padding:13px 15px;border:1px solid #dedbd1;background:#faf8f2;border-radius:14px;margin:12px 0;font-size:14px;line-height:1.7;color:#5b6259}
#wlMobileGuide strong{display:block;font-size:15px}
}
#wlDraftStatus{font-size:13px;color:#697a6f;margin-top:6px}
</style>
<script>
(function(){
const key='wl-studio-draft-v1';
function fields(){return [...document.querySelectorAll('#app input,#app textarea,#app select')].filter(el=>el.id&&el.type!=='file'&&el.type!=='password'&&el.type!=='hidden'&&el.type!=='submit')}
function save(){
try{const data={};fields().forEach(el=>{data[el.id]=el.type==='checkbox'?el.checked:el.value});localStorage.setItem(key,JSON.stringify(data));const status=document.getElementById('wlDraftStatus');if(status)status.textContent='✓ 設計資料已儲存在這台裝置';}catch(e){}
}
function restore(){
try{const data=JSON.parse(localStorage.getItem(key)||'null');if(!data)return;fields().forEach(el=>{if(!(el.id in data))return;if(el.type==='checkbox')el.checked=!!data[el.id];else el.value=data[el.id];el.dispatchEvent(new Event('change',{bubbles:false}));});const status=document.getElementById('wlDraftStatus');if(status)status.textContent='✓ 已還原上次填寫的資料';}catch(e){}
}
function setup(){
const app=document.getElementById('app');if(!app)return;
const guide=document.createElement('div');guide.id='wlMobileGuide';guide.innerHTML='<strong>📱 手機操作小提醒</strong>先在旺林完成設計 → 複製 AI 指令 → 切換到已登入的 ChatGPT／Canva App 貼上。回到網站時，已填寫的文字設定會保留。<div id="wlDraftStatus">設計文字將自動儲存在這台裝置</div>';
const result=document.getElementById('result');if(result)result.insertAdjacentElement('afterbegin',guide);
restore();
let timer;app.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(save,350)});app.addEventListener('change',()=>{clearTimeout(timer);timer=setTimeout(save,350)});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')save()});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();
</script>`;
html=html.replace('</body>',mobileFlow+'</body>');

const preparationImport = "<script>(function(){\nconst $id=id=>document.getElementById(id);\nconst home=$id('wlStudioHome'),start=$id('wlRichMenu');\nif(!home||!start)return;\nconst map={'large-1':'t1','large-2-v':'t2v','large-2-h':'t2h','large-3-left':'t3v','large-4-top':'t13','large-4-grid':'t4','large-6':'t6','small-3':'ts3','small-2-left-small':'ts2a','small-2-left-large':'ts2b','small-2-equal':'ts2','small-1':'ts1'};\nconst clean=v=>typeof v==='string'?v.trim():'';\nconst list=v=>Array.isArray(v)?v.filter(x=>typeof x==='string').map(clean).filter(Boolean):[];\nconst panel=document.createElement('section');\npanel.className='card';\npanel.style.cssText='margin:16px 0;padding:20px;background:#fffdf8';\npanel.innerHTML='<h2>選擇圖文選單設計方式</h2><p class=\"sub\">可匯入課前準備單，也可直接使用原有設計工具。</p><button type=\"button\" class=\"btn primary\" id=\"wlImportToggle\">匯入第一階段準備單</button> <button type=\"button\" class=\"btn secondary\" id=\"wlDirectDesign\">直接開始設計</button><div id=\"wlImportForm\" hidden style=\"margin-top:14px\"><label for=\"wlPlanUrl\">貼上學員分享的準備單網址（也可貼上整段 LINE 訊息）</label><textarea id=\"wlPlanUrl\" rows=\"3\" style=\"width:100%;margin:8px 0;font-size:16px\" placeholder=\"https://wanglin-line-preparation.vercel.app/share#v1=…\"></textarea><button type=\"button\" class=\"btn primary\" id=\"wlImportApply\">讀取並匯入</button><p id=\"wlImportStatus\" role=\"status\" aria-live=\"polite\"></p></div>';\nhome.insertBefore(panel,home.querySelector('.studio-grid'));\n$id('wlImportToggle').onclick=()=>{$id('wlImportForm').hidden=false;$id('wlPlanUrl').focus()};\n$id('wlDirectDesign').onclick=()=>start.click();\nfunction decode(raw){\nconst match=raw.match(/https:\\/\\/wanglin-line-preparation\\.vercel\\.app\\/share\\/?#v1=([A-Za-z0-9_-]+)/);\nif(!match||match[1].length>100000)throw Error('請貼上學員完整的專屬分享網址（含 #v1=）。');\nconst s=match[1].replace(/-/g,'+').replace(/_/g,'/');\nconst p=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(s+'='.repeat((4-s.length%4)%4)),c=>c.charCodeAt(0))));\nif(!p||p.schemaVersion!==1||!Array.isArray(p.slots)||p.slots.length>6||!Array.isArray(p.automationNeeds)||!Array.isArray(p.preparedMaterials)||!Array.isArray(p.pendingMaterials))throw Error('準備單格式不相容。');\nif(p.layoutId!==null&&!Object.prototype.hasOwnProperty.call(map,p.layoutId))throw Error('此版型暫不支援匯入。');\nreturn p;\n}\nfunction summary(p){\nconst lines=['LINE 帳號現況：'+(clean(p.accountStatus)||'未填寫'),'自動化需求：'+(list(p.automationNeeds).join('、')||'未指定'),'已備素材：'+(list(p.preparedMaterials).join('、')||'無'),'待備素材：'+(list(p.pendingMaterials).join('、')||'無'),'補充素材：'+(clean(p.extraMaterials)||'無'),'補充說明：'+(clean(p.notes)||'無')];\nif(!p.layoutId)lines.unshift('第一階段未規劃圖文選單，請自行選擇版型。');\nif(['large-3-left','large-4-top'].includes(p.layoutId))lines.unshift('已帶入相對應分格，兩階段的格線比例可能不同，請確認版型。');\nfor(const [id,target] of [['wlImportedMenu',$id('brand')?.closest('section')],['wlImportedReply',$id('autoReplyDesigner')]]){\nif(!target)continue;\nlet box=$id(id);if(!box){box=document.createElement('details');box.id=id;box.style.cssText='padding:14px;background:#f4f1e9;border-radius:12px;margin:12px 0';const title=document.createElement('summary');title.textContent='第一階段準備單｜教學參考';box.append(title,document.createElement('div'));target.prepend(box);}\nbox.lastElementChild.textContent=lines.join('\\n');box.lastElementChild.style.whiteSpace='pre-wrap';box.open=true;\n}\n}\n$id('wlImportApply').onclick=()=>{\nconst status=$id('wlImportStatus');\ntry{\nconst p=decode($id('wlPlanUrl').value.trim());\nconst template=p.layoutId?map[p.layoutId]:null;\nconst target=template?[...largeTemplates,...smallTemplates].find(t=>t.id===template):null;\nif(template&&(!target||p.slots.length!==target.zones))throw Error('準備單的版型與格數不一致。');\nif(!window.confirm('匯入將覆蓋目前品牌、選單及回覆草稿，並清空原設計色彩與照片。確定匯入這位學員？'))return;\nfor(const id of ['brand','industry','audience','colors','brandStyle','feeling','assetRequest','brandPhoto','welcomeBrand','welcomeServices','welcomeMessage','replyImage']){const el=$id(id);if(el)el.value='';}\n$id('brand').value=clean(p.studentName);\n$id('industry').value=clean(p.industry);\nif($id('welcomeBrand'))$id('welcomeBrand').value=clean(p.studentName);\nif(target){selectMenuSize(template.startsWith('ts')?'small':'large');selectedTemplate=target;renderTemplates();}\nrenderMenus([]);\nconst labels=Array.from({length:selectedTemplate.zones},(_,i)=>{const slot=p.slots.find(s=>s&&s.id===String.fromCharCode(65+i));const v=target?clean(slot?.label):'';return v==='未設定'?'':v});\nlabels.forEach((v,i)=>{const el=$id('menu'+i);if(el)el.value=v;});\nfor(const k of Object.keys(replyData))delete replyData[k];\nreplyLayoutId=selectedTemplate.id;replyActive=0;$id('replyLayout').value=replyLayoutId;\nlabels.forEach((name,i)=>{if(name)replyData[replyLayoutId+':'+i]={name,keyword:name,info:'',message:''}});\nif(replyImageUrl){URL.revokeObjectURL(replyImageUrl);replyImageUrl='';}\n$id('replyMapBg').style.backgroundImage='';$id('replyMapEmpty').hidden=false;\nrenderReplyZones();renderCompositionPreviews();updateNote();\nif($id('welcomeMessage'))$id('welcomeMessage').dispatchEvent(new Event('input',{bubbles:true}));\nsummary(p);\n$id('brand').dispatchEvent(new Event('input',{bubbles:true}));\nstatus.textContent='匯入完成！請確認資料後開始設計。';\n$id('wlPlanUrl').value='';\nstart.click();\n}catch(e){status.textContent='無法匯入：'+(e instanceof SyntaxError?'準備單資料不完整，請重新複製網址。':e.message)+' 您仍可直接開始設計。';}\n};\n})();</script>";
html=html.replace('</body>',preparationImport+'</body>');
const visualUpgrade="<style>.wl-v2-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:12px 0}.wl-v2-grid button{white-space:normal;padding:8px;text-align:left;border:1px solid #dedbd1;background:#fff;color:#45443f}.wl-v2-grid button[aria-pressed=true]{outline:3px solid #64836d}.wl-v2-grid small,.wl-v2-file small{display:block;font-size:12px;overflow-wrap:anywhere}.wl-v2-swatches{display:flex;height:43px;border-radius:7px;overflow:hidden;margin-bottom:7px}.wl-v2-swatches i{flex:1}.wl-v2-custom{display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin:8px 0}.wl-v2-custom input{width:44px;padding:3px}.wl-v2-assets{display:grid;gap:10px}.wl-v2-file{border:1px solid #ddd9cf;padding:10px;border-radius:10px;min-width:0}.wl-v2-file input{width:100%;font-size:14px}.wl-v2-file img{max-width:100%;max-height:130px;object-fit:contain}.wl-v2-file img[hidden]{display:none}.wl-v2-file .btn{font-size:13px;padding:6px;margin:5px}#wlV2Board{position:relative;overflow:hidden;border-radius:12px;width:100%;max-width:760px;margin:auto}.wl-v2-cell{position:absolute;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:4px;padding:8px;text-align:center;overflow:hidden}.wl-v2-cell strong{font-size:clamp(12px,2.5vw,24px);overflow-wrap:anywhere;z-index:1}.wl-v2-preview-logo{max-width:35%;max-height:25%;object-fit:contain}.wl-v2-preview-portrait{max-width:48%;max-height:50%;object-fit:contain}.wl-v2-preview #wlV2Caption{font-size:13px;overflow-wrap:anywhere}@media(max-width:680px){.wl-v2-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}</style><script>(function(){\nconst el=id=>document.getElementById(id), colors=el('colors'), menus=el('menus'), brand=el('brand');\nif(!colors||!menus||!brand)return;\nconst palettes=[['質感奶茶','#F5EBDD','#D9C3AA','#B39578','#765943'],['自然墨綠','#F3F0E6','#B4C2AA','#718B74','#345448'],['精品黑金','#FAF5E9','#E5D5B5','#C7A35D','#202020'],['柔美粉紫','#F8E8EF','#DDB8CF','#B49ACB','#856B9E'],['專業藍灰','#EDF2F6','#B1C4D4','#6F8CA6','#344D65'],['活力暖橘','#FFF0DA','#F4C183','#E69550','#B86A45'],['日系米白','#FAF7F0','#E9E1D3','#C5BAA8','#918575'],['莫蘭迪','#E2DCD6','#B5B8AC','#C3A4A2','#8B929D'],['療癒粉綠','#F9E6E4','#E6C5C5','#BBCBB5','#799781'],['神秘星空','#E4D2A4','#9687BE','#49456E','#191C39'],['清新海洋','#EFF9F7','#B2DDD9','#67B1C2','#32758B'],['經典酒紅','#F6EDE2','#D6B8A5','#984C58','#642A39']];\nconst emit=x=>x.dispatchEvent(new Event('input',{bubbles:true}));\nconst button=(name,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.className='btn secondary';b.onclick=fn;return b};\nconst grid=document.createElement('div');grid.className='wl-v2-grid';colors.parentElement.querySelector('.wl-palettes')?.remove();colors.before(grid);\nfor(const [name,...hex] of palettes){const b=button(name,()=>{colors.value=name+' '+hex.join('、');emit(colors)});b.dataset.paletteName=name;const sw=document.createElement('span');sw.className='wl-v2-swatches';hex.forEach(c=>{const s=document.createElement('i');s.style.background=c;sw.append(s)});b.prepend(sw);grid.append(b)}\ngrid.append(button('AI 自動配色',()=>{colors.value='';emit(colors)}));\nconst custom=document.createElement('div');custom.className='wl-v2-custom';custom.textContent='自訂配色：';const picks=['#F5EBDD','#B4C2AA','#345448'].map(c=>{const x=document.createElement('input');x.type='color';x.value=c;x.setAttribute('aria-label','自訂顏色');custom.append(x);return x});custom.append(button('套用自訂色',()=>{colors.value=picks.map(x=>x.value).join('、');emit(colors)}));colors.before(custom);\nconst presets=[['講師／教育',['課程介紹','課程報名','學員回饋','最新課表','常見問題','聯絡老師']],['紫微／命理',['關於老師','命理服務','服務價目表','立即預約','命理文章','常見問題']],['塔羅／身心靈',['關於我','塔羅占卜','療癒服務','立即預約','個案回饋','最新活動']],['個人品牌',['品牌故事','服務項目','合作邀約','立即預約','社群平台','聯絡方式']],['美容／美業',['服務項目','服務價目表','立即預約','作品欣賞','品牌介紹','營業資訊']],['店家／生活服務',['商品介紹','優惠活動','線上訂購','營業時間','地址與地圖','聯絡方式']]];\nconst pg=document.createElement('div');pg.className='wl-v2-grid';menus.before(pg);\nfunction applyPreset(v){if(Array.from(menus.querySelectorAll('input')).some(x=>x.value.trim())&&!confirm('確定覆蓋目前的選單文字？'))return;const vals=selectedTemplate.id==='t13'?[brand.value,...v]:v;menus.querySelectorAll('input[id^=menu]').forEach((x,i)=>{x.value=vals[i]||'';emit(x)});renderReplyZones();refresh()}\nfor(const [n,v] of presets){const b=button(n,()=>applyPreset(v));const s=document.createElement('small');s.textContent=v.slice(0,3).join('・');b.append(s);pg.append(b)}pg.append(button('清空／自行輸入',()=>applyPreset([])));\nconst assets=document.createElement('div');assets.className='wl-v2-assets';assets.innerHTML='<h3>品牌素材｜分開上傳</h3><p>圖片僅在本機預覽。複製指令後，請將相同原圖另外附到 ChatGPT 或 Canva。</p>';const files={};const urls={};const defs=[['plan','課前準備單圖片'],['logo','品牌 LOGO'],['portrait','個人形象照'],['reference','風格參考圖片']];\nfor(const [key,name] of defs){const item=document.createElement('div');item.className='wl-v2-file';const label=document.createElement('label');label.textContent=name;const input=document.createElement('input');input.type='file';input.accept='image/*';input.id='wlV2'+key;label.htmlFor=input.id;const img=document.createElement('img');img.alt=name;img.hidden=true;const status=document.createElement('small');status.textContent='未選取';const clear=button('移除',()=>{input.value='';input.dispatchEvent(new Event('change',{bubbles:true}))});const download=button('下載原圖',()=>{if(!files[key])return;const a=document.createElement('a');a.href=urls[key];a.download=files[key].name;a.click()});download.disabled=true;input.onchange=()=>{if(urls[key])URL.revokeObjectURL(urls[key]);delete urls[key];delete files[key];img.hidden=true;img.removeAttribute('src');const f=input.files[0];if(f){files[key]=f;urls[key]=URL.createObjectURL(f);img.src=urls[key];img.hidden=false;status.textContent=f.name}else status.textContent='未選取';download.disabled=!f;refresh()};item.append(label,input,img,status,clear,download);assets.append(item)}\nel('brandPhoto').closest('.photo-column').prepend(assets);\nconst preview=document.createElement('section');preview.className='card wl-v2-preview';preview.innerHTML='<h2>品牌整體視覺即時預覽</h2><p class=\"sub\">色彩、構圖、功能與素材同步呈現｜概念示意，非 AI 成品</p><div id=\"wlV2Board\"></div><p id=\"wlV2Caption\"></p>';menus.closest('section').after(preview);\nconst board=el('wlV2Board');\nfunction refresh(){const raw=colors.value;const hex=raw.match(/#[0-9a-f]{6}/gi)||[];const palette=hex.length?hex:palettes[1].slice(1);grid.querySelectorAll('[data-palette-name]').forEach(b=>b.setAttribute('aria-pressed',String(raw.startsWith(b.dataset.paletteName))));const p=palette[0],accent=palette[1]||p,dark=palette[palette.length-1];board.replaceChildren();board.style.aspectRatio=menuSize==='small'?'2500 / 843':'2500 / 1686';board.style.background='linear-gradient(135deg,'+p+','+accent+')';board.style.color=dark;const r=regions(selectedTemplate.id),h=menuSize==='small'?843:1686;const mode=el('composition').value;for(const [i,[x,y,w,hh]] of r.entries()){const cell=document.createElement('div');cell.className='wl-v2-cell';cell.style.cssText='left:'+x/25+'%;top:'+y/h*100+'%;width:'+w/25+'%;height:'+hh/h*100+'%;';if(mode==='cards')cell.style.border='2px solid '+dark;if(mode==='editorial')cell.style.borderBottom='1px solid '+dark;if(mode==='minimal')cell.style.background=p;if(mode==='integrated')cell.style.background='transparent';if(mode==='portrait'||mode==='product')cell.style.background=i===0?'transparent':p+'aa';if(i===0){for(const key of ['logo','portrait'])if(urls[key]){const img=document.createElement('img');img.src=urls[key];img.alt=key==='logo'?'LOGO':'人物';img.className='wl-v2-preview-'+key;cell.append(img)}}const name=document.createElement('strong');name.textContent=el('menu'+i)?.value||(i===0?brand.value:'功能 '+(i+1))||'品牌名稱';cell.append(name);board.append(cell)}el('wlV2Caption').textContent=(raw||'AI 自動配色（目前示意色）')+'｜'+selectedStyle.name+'｜'+selectedTemplate.name}\nconst oldGenerate=generate;\nfunction materialText(){const a=[];if(files.plan)a.push('準備單原圖：請讀取其品牌、尺寸、分格與文字；若與本次確認欄位衝突，先請老師確認，不可猜測。');if(files.logo)a.push('LOGO 原圖：保持原始比例、文字和識別，不重新繪製；必要時在成品後製疊加原始 LOGO。');if(files.portrait)a.push('個人形象照：使用原圖，保持五官、辨識特徵及自然比例；勿虛構替代人物。');if(files.reference)a.push('風格參考圖：參考配色、構圖及材質，不複製無關文字或品牌。');return a.length?'\\n\\n【本次已選取的獨立素材】\\n'+a.join('\\n')+'\\n請先確認已在目的 AI 工具另外附上上述原圖；未收到時先要求上傳。':''}\ngenerate=function(){oldGenerate();el('out').textContent+=materialText()};\ncopyIt=function(){generate();const s=el('out').textContent;if(navigator.clipboard?.writeText)navigator.clipboard.writeText(s).then(()=>{el('msg').style.display='block';setTimeout(()=>el('msg').style.display='none',2200)}).catch(()=>window.prompt('請複製 GPT 指令',s));else window.prompt('請複製 GPT 指令',s)};\nconst oldCanva=copyCanvaPrompt;copyCanvaPrompt=function(){generate();oldCanva()};\ndocument.getElementById('app').addEventListener('input',refresh);document.getElementById('app').addEventListener('change',refresh);document.getElementById('app').addEventListener('click',()=>requestAnimationFrame(refresh));new MutationObserver(refresh).observe(menus,{childList:true,subtree:true});refresh();\n})();</script>";
html=html.replace('</body>',visualUpgrade+'</body>');
const adminPanel=u.role==='admin'?`<div id="wlAdminOverlay" style="display:none;position:fixed;inset:0;background:#f0f6f3;z-index:99999;flex-direction:column"><div style="background:#fff;padding:12px 18px;display:flex;justify-content:space-between;align-items:center;box-shadow:0 2px 12px #0001;font-family:system-ui"><strong>🌿 旺林｜學員管理</strong><button type="button" onclick="wlCloseAdmin()" style="background:#2f625c;color:white;border:0;border-radius:10px;padding:10px 18px;cursor:pointer">← 返回圖文選單設計</button></div><iframe id="wlAdminFrame" title="學員管理" style="width:100%;flex:1;border:0" loading="lazy"></iframe></div><script>function wlOpenAdmin(){document.getElementById('wlAdminOverlay').style.display='flex';document.getElementById('wlAdminFrame').src='/admin'}function wlCloseAdmin(){document.getElementById('wlAdminOverlay').style.display='none';document.getElementById('wlAdminFrame').src='about:blank'}</script>`:'';
html=html.replace('</body>',adminPanel+'<div style="position:fixed;right:16px;bottom:14px;background:#fff;padding:8px 12px;border-radius:12px;box-shadow:0 3px 20px #0002;z-index:999"><button type="button" id="adminLink" onclick="wlOpenAdmin()" style="border:0;background:#2f625c;color:white;padding:8px 14px;border-radius:9px;cursor:pointer">⚙ 學員管理</button>　<a href="#" onclick="fetch(\'/api/session\',{method:\'POST\'}).then(()=>location.href=\'/\');return false">登出</a></div><script>if('+JSON.stringify(u.role)+'!=="admin")document.getElementById("adminLink").remove();</script></body>');
res.setHeader('Content-Type','text/html; charset=utf-8');res.setHeader('Cache-Control','private, no-store');return res.end(html);
}catch(e){res.status(500).end('系統暫時無法開啟')}};