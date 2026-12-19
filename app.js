'use strict';
const paths={home:'<path d="M3 10l9-7 9 7v10H3zM9 20v-7h6v7"/>',file:'<path d="M5 3h10l4 4v14H5zM14 3v5h5M8 12h8M8 16h8"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0116 0v2"/>',bell:'<path d="M5 17h14l-2-4V8a5 5 0 00-10 0v5zM10 20h4"/>',school:'<path d="M3 21V9l9-6 9 6v12zM9 21v-6h6v6M8 10h.01M16 10h.01"/>',check:'<path d="M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6zM8 12l3 3 5-6"/>',search:'<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/>',arrow:'<path d="M9 5l7 7-7 7"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>',refresh:'<path d="M20 8a8 8 0 10.5 7M20 3v5h-5"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 6l9 7 9-7"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',plus:'<path d="M12 4v16M4 12h16"/>',cloud:'<path d="M7 18H6a4 4 0 01-1-8 7 7 0 0113-1 4.5 4.5 0 01-1 9h-1M12 20V11m-4 4 4-4 4 4"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3M12 14v3"/>',alert:'<path d="M12 3L2 20h20zM12 9v5m0 3v.1"/>',qr:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h4v4h-7v-3"/>',send:'<path d="M3 3l19 9-19 9 4-9zM7 12h15"/>',users:'<circle cx="9" cy="8" r="3"/><path d="M2 20v-2a7 7 0 0114 0v2M16 5a3 3 0 010 6m2 3a5 5 0 014 5"/>',edit:'<path d="M4 20l5-1L20 8l-4-4L5 15zM13 7l4 4"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',megaphone:'<path d="M3 9v6h4l12 5V4L7 9zM7 15l2 6h3"/>'};
Object.assign(paths,{
 copy101:'<rect x="8" y="8" width="12" height="13" rx="3"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2"/>',
 back101:'<path d="M20 12H4m7-7-7 7 7 7"/>',
 key101:'<circle cx="8" cy="15" r="5"/><path d="m12 12 9-9m-5 5 3 3m0-6 2 2"/>',
 eye101:'<path d="M2 12q10-16 20 0-10 16-20 0Z"/><circle cx="12" cy="12" r="3"/>',
 shield101:'<path d="M12 3 4 6v6q1 6 8 9 7-3 8-9V6Z"/><path d="M9 12h6"/>'
});
const icon=n=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${paths[n]||paths.file}</svg>`;


const $=id=>document.getElementById(id), E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const apiBase='https://osuo.onrender.com';
let token='',user=null,page='home',mode='work',schools=[],docs=[];
const modules={credential:['Цифрове посвідчення','user'],customModules:['Власні модулі','grid'],seals:['Штампи і печатки','file'],schools:['Реєстр закладів освіти','school'],documents:['Накази та рішення','file'],documentArchive:['Архів документів','file'],licenses:['Ліцензії','check'],applications:['Електронні заяви','mail'],certificates:['Тимчасові довідки','file'],extracts:['Витяги','file'],summary:['Зведений витяг','file'],contracts:['Договори','file'],joins:['Договори про приєднання','file'],sign:['Документи на підпис','edit'],inspections:['Перевірки','check'],violations:['Порушення','alert'],warnings:['Попередження','alert'],incoming:['Вхідні накази та рішення','mail'],appeals:['Електронні звернення','mail'],tasks:['Доручення','check'],announcements:['Оголошення','bell'],stats:['Статистика','grid'],users:['Користувачі','user'],deputies:['Заступники та адміністратори','user'],roles:['Ролі та призначення','user'],mySchool:['Мій заклад','school'],permissions:['Права доступу','lock'],leadership:['Зміна директора','user'],blocks:['Блокування','lock'],audit:['Журнал дій','clock'],sync:['Синхронізація з МЦО','refresh'],system:['Режим роботи системи','settings'],templates:['Шаблони документів','file'],schoolTemplates:['Шаблони школи','file'],appearance:['Оформлення','settings'],drive:['Google Диск','file'],integrations:['Інтеграції','settings'],staff:['Працівники','user'],verify:['Перевірка документа','check'],profile:['Профіль','user'],home:['Головна','home'],services:['Усі розділи','grid'],search:['Пошук','search']};
const work=['customModules','credential','schools','licenses','documents','documentArchive','applications','certificates','extracts','summary','contracts','joins','sign','inspections','violations','warnings','incoming','appeals','tasks','announcements','stats'];
const admin=['customModules','users','roles','deputies','permissions','leadership','blocks','audit','sync','system','templates','seals','appearance','drive','integrations'];
let grants=[];
const allowed=p=>user?.role==='head'||(['deputy','admin'].includes(user?.role)&&grants.includes(p));
const delegatedPages={seals:'seals.view',users:'users.view',schools:'schools.view',documents:'documents.view',documentArchive:'documents.view',audit:'audit.view',licenses:'licenses.view',templates:'templates.view',sync:'sync.view',sign:'documents.view'};
const deputyPages=()=>[...Object.keys(delegatedPages).filter(k=>allowed(delegatedPages[k])),'announcements','appearance','credential','customModules'];
const active=new Set(['credential','customModules','seals','users','roles','mySchool','deputies','permissions','schools','documents','documentArchive','audit','system','integrations','sync','drive','verify','profile','home','services','search','licenses','templates','announcements','appearance','sign']);
async function api(path,body,timeoutMs=90000,proof111=''){
 const sentWith=token;const ctl=new AbortController(),timer=timeoutMs?setTimeout(()=>ctl.abort(),timeoutMs):null;
 try{
  const r=await fetch(apiBase+'/api/'+path,{method:body===undefined?'GET':'POST',headers:{...(proof111?{'X-OSUO-Confirmation':proof111}:{}),...(token?{Authorization:'Bearer '+token}:{}),...(body!==undefined?{'Content-Type':'application/json'}:{})},...(body!==undefined?{body:JSON.stringify(body)}:{}),cache:'no-store',credentials:'omit',signal:ctl.signal});
  const contentType=r.headers.get('content-type')||'';
  if(r.status===429&&path!=='hub/unlock'&&!path.startsWith('mobile/'))throw Error('Сервер тимчасово обмежує запити (HTTP 429). Повторіть після завершення обмеження.');
  if(!contentType.toLowerCase().includes('json'))throw Error('API ОСУО повернув не JSON (HTTP '+r.status+'). Можливо, Render ще запускається. Перевірте стан сервера та повторіть вхід.');
  const data=await r.json().catch(()=>null);
  if(sentWith!==token&&sentWith)throw Error('Сеанс змінився.');
  if(r.status===428&&data?.detail?.type==='passkey'&&!proof111){clearTimeout(timer);return step111(data.detail,path,body,timeoutMs)}
  if((r.status===401||(r.status===403&&path.startsWith('credential')&&['Обліковий запис заблоковано','Доступ не надано'].includes(data?.detail)))&&token){pending112='';active112='';token='';user=null;reset110();grants=[];page='home';intro111('start','Сеанс завершено. Увійдіть ще раз.');throw Error('Увійдіть повторно');}
  if(!r.ok||data===null)throw Error(typeof data?.detail==='string'?data.detail:'Сервер повернув HTTP '+r.status+'. Спробуйте пізніше.');
  return data;
 }catch(e){if(e.name==='AbortError')throw Error('Сервер не відповів вчасно. Повторіть вхід.');if(e instanceof TypeError)throw Error('Не вдалося підключитися до сервера ОСУО. Перевірте мережу та налаштування CORS.');throw e;}
 finally{if(timer!==null)clearTimeout(timer);}
}
const btn=(label,action,style='primary')=>`<button type="button" class="${style}" data-go="${E(action)}">${E(label)}</button>`;
const header=(t,sub='')=>`<div class="eyebrow">ОСУО</div><h1>${E(t)}</h1><p class="sub">${E(sub)}</p>`;
const kv=(k,v)=>`<div class="kv"><small>${E(k)}</small><b>${E(v||'—')}</b></div>`;
const field=(k,l,type='text')=>`<label class="field">${E(l)}<input name="${k}" type="${type}" required></label>`;
const form=(k,body,button)=>`<form data-form="${k}" class="panel">${body}<button type="submit" class="primary full">${E(button)}</button></form>`;
const logo='<div class="logo">ОСУО<small>ОНЛАЙН-СИСТЕМА<br>УПРАВЛІННЯ ОСВІТОЮ</small></div>';
const tile=k=>`<button class="tile" data-go="${k}">${icon(modules[k][1])}<span>${E(modules[k][0])}</span>${active.has(k)?'':'<small class="fineprint">Не підключено</small>'}</button>`;
const nav=k=>`<button class="menu ${page===k?'on':''}" data-go="${k}">${icon(modules[k][1])}<span>${E(modules[k][0])}</span></button>`;
const roleButton=r=>user?.role==='head'&&r.role!=='head'?btn('Змінити роль','role:'+r.telegram_id,'secondary'):'';
const roleLabel=r=>({head:'Голова ОСУО',deputy:'Заступник голови',admin:'Адміністратор ОСУО',director:'Директор',applicant:'Заявник'}[r]||r);
function tell(t){$('toast').textContent=t;$('toast').hidden=false;setTimeout(()=>$('toast').hidden=true,4000)}
const bottomKeys=['home','services','documents','verify','profile'];
const bottomLabels={home:'Головна',services:'Сервіси',documents:'Документи',verify:'Перевірка',profile:'Кабінет'};
function navKeys(){return user?.verified&&(user.role==='head'||allowed('documents.view'))?bottomKeys:['home','services','verify','profile'];}
function navActive(keys){if(page==='credential')return 'profile';if(keys.includes(page))return page;if(page==='sign'||page==='documentArchive'||page==='new-document'||page.startsWith('doc:'))return keys.includes('documents')?'documents':'services';return 'services';}
function updateBottom(){const n=$('bottom99');if(!n)return;const keys=navKeys(),signature=keys.join(',');if(n.dataset.keys!==signature){n.innerHTML='<div class="nav-pill99" aria-hidden="true"></div>'+keys.map(k=>`<button type="button" class="nav-item" data-go="${k}">${icon(modules[k][1])}<span>${bottomLabels[k]}</span></button>`).join('');n.dataset.keys=signature;}n.style.setProperty('--nav-count',keys.length);const a=navActive(keys);n.style.setProperty('--nav-index',keys.indexOf(a));n.querySelectorAll('button').forEach(b=>{const on=b.dataset.go===a;b.classList.toggle('on',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});}
function frame(html){document.body.classList.remove('signedOut111');releaseHolder101();const side=logo+'<p class="fineprint">Версія 114 · незалежна недержавна система</p>'+['home','services','profile','verify',...(user?.verified?allowed110():[])].map(nav).join('')+(user?.verified&&user.role==='head'?(mode==='work'?work:admin).filter(noCustom110).map(nav).join(''):user?.verified&&['deputy','admin'].includes(user.role)?deputyPages().filter(noCustom110).map(nav).join(''):user?.verified?(user.role==='director'?schoolPages:applicantPages).filter(noCustom110).map(nav).join(''):'');if($('side').dataset.signature!==side){$('side').innerHTML=side;$('side').dataset.signature=side;}
 if(!$('content99'))$('main').innerHTML=`<div class="top">${logo}${btn('Профіль','profile','secondary')}</div><div id="content99"></div><footer>ОСУО · Незалежна недержавна система</footer>`;
 $('content99').innerHTML=html;updateBottom();}
let lastMe=0, uiBusy=false;
async function navigate99(k){const before=page;if(k==='work'||k==='admin'){mode=k;page='home';}else page=k;
 updateBottom();const expected=page;const title=modules[page]?.[0]||'Розділ';frame(header(title)+'<div class="panel loading99" role="status"><span class="spin99"></span> Завантаження даних…</div>');window.scrollTo(0,0);
 try{if(token&&Date.now()-lastMe>60000){user=await api('me');lastMe=Date.now();}if(page!==expected)return;await render();}catch(e){if(page===expected&&token)frame(header(title)+'<div class="notice">'+E(e.message)+'</div>'+btn('Повторити',expected)+btn('Головна','home','secondary'));throw e;}}
async function render(){
 if(locked110){loginPin110();return}
 if(page==='verify'){renderVerify100();if(!user)$('content99').insertAdjacentHTML('afterbegin',btn('До входу','home','secondary'));return;}
 if(!user){intro111();return;}
 if(!user.verified){frame(header('Підтвердження пошти')+form('email',field('email','Електронна пошта','email'),'Надіслати код')+form('confirm',field('code','Шестизначний код'),'Підтвердити'));return;}
 if(await render110()||await render100())return;
 if(page==='profile'){frame(header('Особистий кабінет')+'<div class="panel">'+kv('Ім’я',user.name)+kv('Telegram ID',user.telegram_id)+kv('Пошта',user.email)+kv('Роль',roleLabel(user.role))+(credentialAllowed100()?btn('Моє посвідчення','credential'): '')+btn('Безпека','security','secondary')+btn('Вийти','logout','secondary')+'</div>');return;}
 if(page==='appearance'){await renderExtra();return;}
 if(page==='seals'){await renderSeals();return;}
 if(page==='roles'||page.startsWith('role:')){if(user.role!=='head'){frame(header('Доступ обмежено'));return;}await renderRoles();return;}
 if(page==='mySchool'&&user.role==='director'){const own=await api('schools');frame(header('Мій заклад')+own.map(s=>'<div class="panel"><h2>'+E(s.name)+'</h2>'+kv('Номер',s.id)+kv('Статус',s.status)+kv('Контактна пошта',s.contact_email)+'</div>').join('')+(!own.length?'<div class="empty">Заклад не призначено</div>':''));return;}
 if(['deputy','admin'].includes(user.role)){
  grants=(await api('access/me')).permissions;
  if(page==='home'||page==='services'){frame(header(user.role==='admin'?'Кабінет адміністратора':'Кабінет заступника',user.name)+'<div class="hero"><h2>Надані повноваження</h2><p>Доступ визначає голова ОСУО.</p></div><div class="grid">'+deputyPages().map(tile).join('')+'</div>'+(!deputyPages().length?'<div class="notice">Повноваження ще не надано.</div>':''));return;}
  if(page==='announcements'){await renderExtra();return;}
  const required=page==='template-new'?'templates.create':page.startsWith('template-edit:')?'templates.edit':page.startsWith('school:')?'schools.view':page.startsWith('doc:')?'documents.view':page==='new-school'?'schools.create':page==='new-document'?'documents.create':delegatedPages[page];
  if(!required||!allowed(required)){frame(header('Доступ обмежено')+btn('Головна','home'));return;}
 }
 if(page==='announcements'){await renderExtra();return;}
 if(user.role!=='head'&&!['deputy','admin'].includes(user.role)){
  const pages=user.role==='director'?schoolPages:applicantPages;
  if(pages.includes(page)&&await renderRegistry())return;
  frame(header(user.role==='director'?'Кабінет директора':'Кабінет заявника',user.name)+'<div class="grid">'+pages.map(tile).join('')+'</div>');return;
 }
 if(page==='home'||page==='services'){frame(header(page==='home'?'Робочий простір':'Усі розділи',user.name)+`<div class="tabs">${btn('Робочий кабінет','work',mode==='work'?'primary':'secondary')}${btn('Адміністрування','admin',mode==='admin'?'primary':'secondary')}</div><div class="hero"><span class="tag">ОСУО 2.0</span><h2>${mode==='work'?'Кабінет голови ОСУО':'Адміністративна панель'}</h2>${btn('Глобальний пошук','search','secondary')}</div><div class="grid">${(page==='services'?[...new Set([...work,...admin])]:mode==='work'?work:admin).map(tile).join('')}</div>`);return;}
 if(await renderRegistry())return;
 if(await renderExtra())return;
 if(page==='users'){const rows=await api('access/users');frame(header('Користувачі','Зареєстровані облікові записи')+'<div class="list">'+rows.map(r=>'<div class="panel">'+kv('Ім’я',r.name)+kv('Telegram ID',r.telegram_id)+kv('Роль',roleLabel(r.role))+kv('Статус',r.blocked?'Заблоковано':r.verified?'Пошта підтверджена':'Пошта не підтверджена')+roleButton(r)+'</div>').join('')+'</div>');return;}
 if(page==='deputies'||page==='permissions'||page.startsWith('permissions:')){
  const r=await api('access/deputies');
  if(page.startsWith('permissions:')){const target=r.users.find(x=>x.telegram_id===page.slice(12));if(!target){page='permissions';return render();}frame(header('Права доступу',target.name)+'<div class="panel">'+kv('Telegram ID',target.telegram_id)+'</div>'+form('permissions',permissionFields(r.catalog,target.permissions),'Зберегти повноваження')+roleButton(target)+btn('Назад','permissions','secondary'));return;}
  const list=r.users.map(x=>'<div class="panel">'+kv('Ім’я',x.name)+kv('Telegram ID',x.telegram_id)+kv('Роль',roleLabel(x.role))+kv('Кількість повноважень',String(x.permissions.length))+btn('Редагувати права','permissions:'+x.telegram_id)+roleButton(x)+(page==='deputies'?btn('Відкликати доступ','revoke:'+x.telegram_id,'secondary'):'')+'</div>').join('');
  frame(header(page==='deputies'?'Заступники та адміністратори':'Права доступу','Індивідуальні повноваження')+(page==='deputies'?form('appoint',field('telegram_id','Telegram ID зареєстрованого користувача')+'<p class="fineprint">Після призначення всі права вимкнені.</p>','Надати доступ'):btn('Призначити роль','roles'))+list+(!r.users.length?'<div class="empty">Заступників ще немає</div>':''));return;
 }
 if(page==='schools'){schools=await api('schools');frame(header('Реєстр закладів освіти')+(allowed('schools.create')?btn('Зареєструвати заклад','new-school'):'')+'<div class="list">'+schools.map(s=>`<button class="rowbutton" data-go="school:${E(s.id)}">${icon('school')}<span class="body"><b>${E(s.name)}</b><small>${E(s.id)} · ${E(s.status)}</small></span></button>`).join('')+(!schools.length?'<div class="empty">Реєстр порожній</div>':'')+'</div>');return;}
 if(page.startsWith('school:')){let s=schools.find(x=>x.id===page.slice(7));if(!s){page='schools';return render()}frame(header(s.name,s.id)+'<div class="panel">'+Object.entries({ 'Реєстраційний номер закладу освіти ОСУО':s.id,'Засновник':s.founder,'Власник':s.owner,'Контактна пошта':s.contact_email,'Статус':s.status}).map(([k,v])=>kv(k,v)).join('')+'</div>'+btn('Назад до реєстру','schools','secondary'));return;}
 if(page==='new-school'){frame(header('Реєстрація закладу')+form('school',field('name','Повна назва')+field('short_name','Скорочена назва')+field('founder','Засновник')+field('owner','Власник')+field('contact_email','Контактна пошта','email'),'Зберегти заклад'));return;}
 if(page==='sign'){docs=await api('documents');frame(header('Документи на підпис','Реєстр чернеток та запитів МЦО')+(allowed('sync.view')?btn('Синхронізація','sync','secondary'):'')+docs.map(d=>`<button class="rowbutton" data-go="doc:${E(d.id)}">${icon('file')}<span class="body"><b>${E(d.title)}</b><small>${E(d.id)}</small></span></button>`).join('')+(!docs.length?'<div class="empty">Документів немає</div>':''));return;}
 if(page==='documents'||page==='documentArchive'){const archived=page==='documentArchive';docs=await api('documents'+(archived?'?archived=true':''));frame(header(archived?'Архів документів':'Реєстр документів')+(!archived&&allowed('documents.create')?btn('Створити документ','new-document'):'')+btn(archived?'До реєстру':'Архів документів',archived?'documents':'documentArchive','secondary')+'<div class="list">'+docs.map(d=>`<button class="rowbutton" data-go="doc:${E(d.id)}">${icon('file')}<span class="body"><b>${E(d.title)}</b><small>${E(d.id)} · ${E(d.status)}</small></span></button>`).join('')+(!docs.length?'<div class="empty">Документів немає</div>':'')+'</div>');return;}
 if(page.startsWith('doc:')){let d=docs.find(x=>x.id===page.slice(4));if(!d){docs=await api('documents');d=docs.find(x=>x.id===page.slice(4));}if(!d){page='documents';return render()}const [requests,g,link]=await Promise.all([api('documents/'+encodeURIComponent(d.id)+'/mco-requests'),api('documents/'+encodeURIComponent(d.id)+'/graphics'),boss110()?hapi('linked/'+encodeURIComponent(d.id)):{}]);const missing=link.signers?.some(uid=>!requests.some(r=>r.signer_telegram_id===uid&&r.delivery_status==='sent'));frame(header(d.title,(d.archived_at?'Архів · ':'')+(missing?'Очікує передачі запитів усім підписантам':signatureStatus(d,requests)))+'<div class="panel">'+kv('Номер документа',d.number)+kv('Реєстраційний номер документа ОСУО',d.id)+kv('Заклад',d.school_id||'ОСУО')+`<a href="${E(d.url)}" target="_blank" rel="noopener noreferrer">Переглянути оригінал на Google Диску</a><p class="notice">Передача запиту не є підписанням. Версія PDF фіксується через Google Drive. Надайте підписанту право перегляду в Google Drive вручну; не відкривайте файл усім.</p></div>`+(user.role==='head'?btn('Переглянути документ PDF','preview-document:'+d.id,'secondary')+'<div class="panel" id="document-preview"></div>':'')+graphicsPanel(g,d)+linked110(link,g,missing)+(!d.archived_at&&d.status==='Чернетка'&&user.role==='head'?btn('Надати ОСУО доступ до цього PDF','pick-existing:'+d.id,'secondary')+(g.prepared?btn('Зафіксувати SHA-256 у Google Drive','freeze:'+d.id,'secondary'):''):'')+(!d.archived_at&&g.prepared&&d.status==='Чернетка'&&!link.route&&allowed('documents.send')?form('mco-send',field('signer_telegram_id','Telegram ID підписанта')+'<p class="fineprint">SHA-256 отримується з Google Drive. Для старого запиту виберіть той самий PDF у Picker та повторно надішліть на той самий ID.</p><label><input type="checkbox" name="confirmed" required> Підтверджую, що документ підготовлено і підписанту надано право перегляду.</label>','Передати запит до МЦО'):'')+'<div class="panel"><h2>Запити до МЦО</h2>'+requests.map((r,i)=>kv('Підписант №'+(i+1)+' · '+r.signer_telegram_id,r.remote_status==='signed'?(r.signature_valid?'Підпис підтверджено · '+(r.registration_number||''):'Підпис недійсний або анульований'):r.remote_status==='cancelled'?'Скасовано':r.delivery_status==='sent'?'Передано до МЦО; очікує або ще не перевірено':'Підготовлено; можна повторити')).join('')+(!requests.length?'<p>Запитів немає.</p>':'')+'</div>'+(missing?'':signatureCopyPanel(g,d,requests))+documentManagePanel(d,requests)+btn('Назад',d.archived_at?'documentArchive':'documents','secondary'));return;}
 if(page==='new-document'){schools=await api('schools');frame(header('Новий документ')+form('document',`<label class="field">Тип<select name="kind">${documentKinds.map(([k,l])=>`<option value="${k}">${E(l)}</option>`).join('')}</select></label><label class="field">Заклад<select name="school_id"><option value="">ОСУО</option>${schools.map(s=>`<option value="${E(s.id)}">${E(s.name)}</option>`).join('')}</select></label>`+field('title','Назва')+field('number','Номер документа')+field('url','Посилання Google Drive','url')+(user.role==='head'?btn('Вибрати PDF через Google Picker','pick-drive','secondary'):'')+ '<p class="fineprint">Посилання саме на PDF потрібне для автоматичної перевірки версії.</p>','Зберегти чернетку'));return;}
 if(page==='audit'){let rows=await api('audit');frame(header('Журнал дій')+'<div class="panel timeline">'+rows.map(r=>`<div><b>${E(r.action)} · ${E(r.target)}</b><small>${E(r.created_at)} · ${E(r.actor)}</small></div>`).join('')+'</div>');return;}
 if(page==='drive'){const r=await api('google/status');frame(header('Google Диск','Підключення облікового запису голови ОСУО')+'<div class="panel">'+kv('Статус',r.connected?'Дозвіл збережено':'Не підключено')+kv('Дата підключення',r.connected_at)+ '<p class="fineprint">ОСУО запитує доступ лише до вибраних файлів. Авторизація відбувається у зовнішньому браузері. Поки що використовуємо тестові документи.</p>'+(!r.connected?btn('Підключити Google Диск','google-connect'):btn('Відключити Google Диск','google-disconnect','secondary'))+btn('Оновити статус','drive','secondary')+'</div>'+btn('Назад','admin','secondary'));return;}
 if(page==='integrations'){const last=await api('integrations/mco/last-health');frame(header('Інтеграції','З’єднання із зовнішніми сервісами')+'<div class="panel"><h2>МЦО Е-ПІДПИС</h2><p>Перевірка доступу до серверного API та реєстру запитів.</p>'+btn('Перевірити з’єднання','mco-check')+'<div id="mco-result" role="status">'+E(mcoHealthLabel(last))+'</div></div>'+btn('Назад','admin','secondary'));return;}
 if(page==='sync'){const rows=await api('integrations/mco/sync');frame(header('Синхронізація з МЦО','Останні 100 запитів ОСУО')+(user.role==='head'?btn('Оновити чергу','sync-next','secondary'):'')+'<p class="notice">Статус підпису перевіряється за кожним запитом окремо. Останній підтверджений стан зберігається при помилці зв’язку. Документ не публікується автоматично.</p>'+rows.map(r=>'<div class="panel">'+kv('Документ',r.title)+kv('Номер ОСУО',r.document_id)+kv('Telegram ID підписанта',r.signer_telegram_id)+kv('Доставка',r.delivery_status==='sent'?'Передано':'Підготовлено')+kv('Останній статус МЦО',({pending:'Очікує підписання',signed:r.signature_valid?'Підпис підтверджено':'Запис підписання є, підпис недійсний',cancelled:'Скасовано'}[r.remote_status]||'Не перевірено'))+kv('Номер підпису МЦО',r.registration_number)+kv('Остання перевірка (UTC)',r.checked_at)+(user.role==='head'?btn('Синхронізувати','mco-sync:'+r.id):'')+'</div>').join('')+(!rows.length?'<div class="empty">Запитів ще немає</div>':'')+btn('Назад',user.role==='head'?'admin':'home','secondary'));return;}
 if(page==='system'){let m=await api('mode');frame(header('Режим роботи системи')+form('mode',`<label class="field">Режим<select name="mode">${[['normal','Звичайний'],['limited','Обмежений'],['maintenance','Технічний']].map(([v,l])=>`<option value="${v}" ${v===m.mode?'selected':''}>${l}</option>`).join('')}</select></label>`,'Застосувати'));return;}
 if(page==='search'){schools=await api('schools');docs=await api('documents');frame(header('Глобальний пошук','Підключені реєстри')+'<input id="query" class="searchbox" placeholder="Назва або реєстраційний номер"><div id="results" class="list"></div>');$('query').addEventListener('input',search);search();return;}
 frame(header(modules[page]?.[0]||'Розділ')+'<div class="notice">Модуль ще не підключено до сервера. Затверджені екрани збережено в папці design.</div>'+btn('Усі розділи','services','secondary'));
}
function permissionFields(catalog, selected){
 const groups={'seals':'Штампи і печатки','users':'Користувачі','schools':'Заклади освіти','documents':'Документи','licenses':'Внутрішні ліцензії','templates':'Шаблони','announcements':'Оголошення','sync':'МЦО','audit':'Журнал дій',...Object.fromEntries([...registryKinds,'summary','stats','blocks'].map(k=>[k,modules[k][0]]))};
 return '<p class="fineprint">Оберіть окремі дії. Нові повноваження не вмикаються автоматично. Для керування потрібні відповідні права перегляду.</p>'+Object.entries(groups).map(([prefix,title])=>{const entries=Object.entries(catalog).filter(([key])=>key.startsWith(prefix+'.'));return entries.length?'<div class="permission-group"><h2>'+E(title)+'</h2>'+entries.map(([k,v])=>`<label class="field"><span><input type="checkbox" name="permission" value="${E(k)}" ${selected.includes(k)?'checked':''} style="width:auto;min-height:0"> ${E(v)}</span></label>`).join('')+'</div>':'';}).join('')+'<p class="fineprint">Призначення ролей, редагування прав, Google Диск, створення PDF, запуск синхронізації та режим системи залишаються за головою. Призначення директора та блокування залишаються за головою.</p>';
}
function documentManagePanel(d,requests){
 const archived=Boolean(d.archived_at), canDelete=Boolean(d.can_delete===1||d.can_delete===true)&&!requests.length;
 const mayMove=allowed(archived?'documents.restore':'documents.archive'), mayDelete=allowed('documents.delete');
 if(!mayMove&&!mayDelete)return '';
 return '<div class="panel"><h2>Управління документом</h2>'+ (archived?kv('Архівовано',d.archived_at):'') +
 '<p class="fineprint">Архів не змінює підпис, ліцензію або файл Google Drive. Надіслані запити МЦО залишаються чинними; синхронізація їх статусів триває. Автоповтор підготовлених запитів зупиняється до відновлення документа.</p>'+
 (mayMove?btn(archived?'Відновити в реєстрі':'Архівувати документ','doc-manage:'+(archived?'restore':'archive')+':'+d.id,'secondary'):'')+
 (mayDelete?(canDelete?btn('Видалити чернетку назавжди','doc-manage:delete:'+d.id,'secondary'):'<p class="fineprint">Остаточне видалення недоступне для документів із запитами МЦО, підписами або пов’язаною ліцензією.</p>'):'')+'</div>';
}
function mcoHealthLabel(r){const status=r.connected===true?'Остання перевірка: API відповідав. '+(r.signing_enabled?'Підписання доступне.':'Підписання ще не підключено.'):(r.message||'З’єднання ще не перевіряли.');return status+(r.cached?' · Збережений стан, новий запит не надсилався.':'')+(r.in_progress?' · Інша перевірка триває.':'')+(r.checked_at?' · Перевірено (UTC): '+r.checked_at:'')+(r.last_success?' · Останній успіх (UTC): '+r.last_success:'')+(r.retry_after?' · Наступна спроба після: '+new Date(r.retry_after*1000).toLocaleString('uk-UA'):'');}
function search(){let q=$('query').value.toLowerCase();$('results').innerHTML=[...schools.map(s=>[s.name,s.id,'school:'+s.id]),...docs.map(d=>[d.title,d.id,'doc:'+d.id])].filter(r=>r.slice(0,2).join(' ').toLowerCase().includes(q)).map(r=>`<button class="rowbutton" data-go="${E(r[2])}"><span class="body"><b>${E(r[0])}</b><small>${E(r[1])}</small></span></button>`).join('');}
async function autoSync(){if(user?.role!=='head'||!user.verified)return;try{await api('integrations/mco/sync-next',{});}catch(e){console.info('Синхронізація відкладена');}}
let loginBusy=false;
async function login(){if(loginBusy||token)return;loginBusy=true;try{const tg=window.Telegram?.WebApp; if(!tg?.initData)throw Error('Відкрийте застосунок через бота Telegram.');let r=await api('auth/telegram',{init_data:tg.initData});token=r.token;if(r.pin_required){locked110=true;loginPin110();return}user=r.user;lastMe=Date.now();page='home';try{tg.ready()}catch{}await render();if(user.verified){const session=token;void api('appearance').then(r=>{if(token===session)applyTheme(r.theme)}).catch(()=>{});}void autoSync();}finally{loginBusy=false;}}
document.addEventListener('click',async e=>{let b=e.target.closest('[data-go]');if(!b||uiBusy||b.disabled)return;uiBusy=true;try{let k=b.dataset.go;if(await mobileClick111(k)||await click110(k)||await click100(k))return;if(k.startsWith('preview-copy:')){await showDocumentPreview(k.slice(13),true);return;}if(k.startsWith('document-sync:')){const id=k.slice(14),currentPage=page;b.disabled=true;try{const rows=await api('documents/'+encodeURIComponent(id)+'/mco-requests');for(const r of rows){await api('integrations/mco/sync/'+encodeURIComponent(r.id),{});}const latest=await api('documents/'+encodeURIComponent(id)+'/mco-requests');if(page!==currentPage)return;await render();if(latest.length&&latest.every(r=>r.remote_status==='signed'&&Number(r.signature_valid)===1)&&docs.some(d=>d.id===id&&!d.archived_at)){await api('documents/'+encodeURIComponent(id)+'/signature-copy',{});tell('Підписи підтверджено. Копію з QR МЦО збережено на Google Диску');if(page===currentPage){await render();await showDocumentPreview(id,true);}}else tell('Статус підписів МЦО оновлено');}finally{b.disabled=false;}return;}if(k.startsWith('signature-copy:')){const id=k.slice(15),currentPage=page;b.disabled=true;try{await api('documents/'+encodeURIComponent(id)+'/signature-copy',{});tell('Копія з QR МЦО збережена у Google Drive');if(page===currentPage){await render();await showDocumentPreview(id,true);}}finally{b.disabled=false;}return;}if(k.startsWith('preview-document:')){await showDocumentPreview(k.slice(17));return;}if(await registryClick(k,b))return;if(k.startsWith('doc-manage:')){const [,action,id]=k.split(':');if(!['archive','restore','delete'].includes(action)||!id)return;const doc=docs.find(x=>x.id===id);if(!doc)return;const prompts={delete:'Назавжди видалити чернетку з реєстру ОСУО? PDF на Google Drive залишиться.',archive:'Перемістити документ до архіву? Це НЕ скасує запити або підписи МЦО.',restore:'Повернути документ у реєстр? Підготовлені запити знову зможуть надсилатися.'};if(!confirm(prompts[action]))return;b.disabled=true;try{await api('documents/'+encodeURIComponent(id)+'/manage',{action});page=action==='archive'||(action==='delete'&&doc.archived_at)?'documentArchive':'documents';tell(action==='delete'?'Чернетку видалено':action==='archive'?'Документ архівовано':'Документ відновлено');await render();}finally{b.disabled=false;}return;}if(k==='pick-drive'||k.startsWith('pick-existing:')){b.disabled=true;try{await googlePicker(k.startsWith('pick-existing:')?k.slice(14):null);}finally{b.disabled=false;}return;}if(k==='insert-field'){const t=document.querySelector('[data-form="template"] textarea');const name=prompt('Назва поля (літери, цифри, підкреслення)');if(name===null)return;if(!/^[A-Za-zА-Яа-яІіЇїЄєҐґ0-9_]{1,50}$/.test(name))throw Error('Некоректна назва поля');t.setRangeText('{{'+name+'}}',t.selectionStart,t.selectionEnd,'end');templatePreview();t.focus();return;}if(k.startsWith('freeze:')){b.disabled=true;try{const r=await api('documents/'+encodeURIComponent(k.slice(7))+'/freeze',{});tell('SHA-256 зафіксовано: '+r.document_hash.slice(0,12)+'…');}finally{b.disabled=false;}return;}if(k==='sync-next'){b.disabled=true;try{const r=await api('integrations/mco/sync-next',{});tell(r.updated?'Один запит оновлено':'Немає запитів або ще діє пауза');await render();}finally{b.disabled=false;}return;}if(k.startsWith('template-archive:')||k.startsWith('announcement-archive:')){if(!confirm('Архівувати запис?'))return;const [kind,id]=k.split(':');await api((kind==='template-archive'?'templates/':'announcements/')+encodeURIComponent(id)+'/archive',{});await render();return;}if(k==='google-connect'){b.disabled=true;try{const r=await api('google/start',{});const url=new URL(r.url);if(url.origin!=='https://accounts.google.com')throw Error('Неприпустима адреса Google');if(window.Telegram?.WebApp?.openLink)window.Telegram.WebApp.openLink(url.href);else location.assign(url.href);tell('Після згоди в Google поверніться сюди та оновіть статус.');}finally{b.disabled=false;}return;}if(k==='google-disconnect'){if(!confirm('Відключити Google Диск від ОСУО?'))return;b.disabled=true;try{const r=await api('google/disconnect',{});tell(r.revoked?'Доступ відкликано':'Зв’язок видалено. За потреби відкличте доступ у налаштуваннях Google.');await render();}finally{b.disabled=false;}return;}if(k.startsWith('mco-sync:')){b.disabled=true;try{await api('integrations/mco/sync/'+encodeURIComponent(k.slice(9)),{});tell('Статус МЦО оновлено');await render();}finally{b.disabled=false;}return;}if(k==='mco-check'){b.disabled=true;const out=$('mco-result');out.textContent='Перевірка API. Якщо сервер запускається, відповідь може бути довшою…';try{const r=await api('integrations/mco/health');out.textContent=mcoHealthLabel(r);}catch(err){out.textContent=err.message;}finally{b.disabled=false;}return;}if(k.startsWith('revoke:')){if(!confirm('Відкликати посаду та всі делеговані повноваження?'))return;await api('access/deputies/'+encodeURIComponent(k.slice(7))+'/revoke',{});tell('Доступ відкликано');await render();return;}if(k==='logout'){forget112();try{await api('auth/logout',{},10000)}catch{tell('Локальний вихід виконано. Завершення сеансу на сервері не підтверджено.')}token='';user=null;reset110();grants=[];lastMe=0;applyTheme('original');page='home';await render();}else await navigate99(k);}catch(e){tell(e.message)}finally{uiBusy=false;}});
document.addEventListener('submit',async e=>{let f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();if(uiBusy)return;uiBusy=true;let b=f.querySelector('button[type=submit]');b=e.submitter||b;b.disabled=true;try{let d=Object.fromEntries(new FormData(f));if(await mobileSubmit111(f.dataset.form,d)||await submit110(f.dataset.form,d,e)||await submit100(f.dataset.form,d))return;if(f.dataset.form==='role-change'){await submitRole(d);return;}if(await registrySubmit(f.dataset.form,d))return;if(f.dataset.form.startsWith('license-state:')){if(d.state==='annulled'&&!confirm('Анулювати внутрішню ліцензію?'))return;await api('licenses/'+encodeURIComponent(f.dataset.form.slice(14))+'/state',d);tell('Стан збережено');await render();return;}switch(f.dataset.form){case 'graphics-prepare':{if(!confirm('Зафіксувати вибір? Для іншого вибору потрібно створити нову чернетку.'))return;const selections=Object.fromEntries(Object.entries(d).filter(([k])=>k.startsWith('seal:')).map(([k,v])=>[k.slice(5),v]));await api('documents/'+encodeURIComponent(page.slice(4))+'/graphics/prepare',{selections});docs=await api('documents');tell('Штамп і поля підготовлено. Перегляньте PDF перед підписанням.');await render();await showDocumentPreview(page.slice(4));break;}case 'appearance':{const r=await api('appearance',d);applyTheme(r.theme);tell('Оформлення збережено');await render();break;}case 'license':d.expires_on=d.expires_on||null;await api('licenses',d);tell('Запис створено');await render();break;case 'announcement':await api('announcements',d);tell('Оголошення опубліковано');await render();break;case 'template':await api(page==='template-new'?'templates':'templates/'+encodeURIComponent(page.split(':')[1]),d);page='templates';tell('Шаблон збережено');await render();break;case 'template-generate':{const values=Object.fromEntries(Object.entries(d).filter(([k])=>k.startsWith('value:')).map(([k,v])=>[k.slice(6),v]));const created=await api('templates/'+encodeURIComponent(page.split(':')[1])+'/generate',{title:d.title,number:d.number,school_id:d.school_id||null,values});docs=await api('documents');page='doc:'+created.id;tell('PDF створено у Google Drive');await render();await showDocumentPreview(created.id);break;}case 'appoint':await api('access/deputies',{telegram_id:d.telegram_id.trim()});tell('Заступника призначено без повноважень');await render();break;case 'permissions':await api('access/deputies/'+encodeURIComponent(page.slice(12))+'/permissions',{permissions:new FormData(f).getAll('permission')});tell('Повноваження збережено');await render();break;case 'email':await api('email/send',d);tell('Код надіслано');break;case 'confirm':await api('email/confirm',d);user=await api('me');await render();break;case 'school':await api('schools',d);page='schools';await render();break;case 'document':d.school_id=d.school_id||null;await api('documents',d);page='documents';await render();break;case 'mco-send':{if(!d.confirmed)throw Error('Підтвердьте доступ до PDF.');await api('documents/'+encodeURIComponent(page.slice(4))+'/mco-requests',{signer_telegram_id:d.signer_telegram_id.trim()});tell('Запит передано до МЦО. Після підпису оновіть статус у картці документа.');await render();break;}case 'mode':await api('mode',d);tell('Режим змінено');await render();break;case 'verify':{let r=await api('verify/'+encodeURIComponent(d.id));$('result').textContent=r.message;break;}}}catch(e){tell(e.message)}finally{b.disabled=false;uiBusy=false}});
const documentKinds=[["order", "Наказ"], ["decision", "Рішення"], ["contract", "Договір / договір про приєднання"], ["license", "Внутрішня ліцензія"], ["inspection_act", "Акт перевірки"], ["extract", "Витяг"], ["summary_extract", "Зведений витяг"], ["certificate", "Тимчасова довідка"], ["warning", "Попередження"], ["task", "Доручення"], ["application", "Заява"], ["appeal", "Звернення"], ["violation", "Акт порушення"], ["other", "Інший документ"]];
function selectKind(value='order'){return `<label class="field">Тип документа<select name="kind">${documentKinds.map(([k,l])=>`<option value="${k}" ${value===k?'selected':''}>${E(l)}</option>`).join('')}</select></label>`;}
function schoolSelect(){return `<label class="field">Заклад<select name="school_id"><option value="">ОСУО</option>${schools.map(s=>`<option value="${E(s.id)}">${E(s.name)}</option>`).join('')}</select></label>`;}
function templateFields(t){return [...new Set([...t.matchAll(/\{\{([A-Za-zА-Яа-яІіЇїЄєҐґ0-9_]{1,50})\}\}/g)].map(x=>x[1]))];}
function templatePreview(){const t=document.querySelector('[data-form="template"] textarea[name="body"]');const out=$('templatePreview');if(t&&out){out.textContent=t.value;const f=$('templateFields');if(f)f.textContent=templateFields(t.value).join(', ')||'Немає змінних полів';}}
function applyTheme(theme){document.documentElement.dataset.theme=['original','light','dark'].includes(theme)?theme:'original';}
let pendingPicker=null;
async function googlePicker(existing=null){
 const target=document.querySelector('[data-form="document"] input[name="url"]');const existingDoc=existing?docs.find(d=>d.id===existing):null;
 if(!target&&!existingDoc)throw Error('Відкрийте форму документа');
 const session=token,where=page;const r=await api('google/picker/start',{document_id:existing});
 if(token!==session||page!==where)return;
 const url=new URL(r.url);if(url.origin!=='https://osuo.onrender.com'||url.pathname!=='/drive-picker'||!/^#[A-Za-z0-9_-]{43}$/.test(url.hash))throw Error('Некоректне посилання Picker');
 document.getElementById('picker-handoff')?.remove();
 const panel=document.createElement('div');panel.id='picker-handoff';panel.className='panel';
 panel.innerHTML='<p>Відкрийте Google Drive у зовнішньому браузері. Після вибору PDF поверніться сюди. Перехід дійсний 10 хвилин.</p><button type="button" class="primary" id="picker-open">Відкрити у браузері</button><button type="button" class="secondary" id="picker-result">Отримати результат</button><p id="picker-status" role="status"></p>';
 const anchor=existing?document.querySelector('[data-go="pick-existing:'+CSS.escape(existing)+'"]'):document.querySelector('[data-go="pick-drive"]');
 if(!anchor)return;anchor.after(panel);
 pendingPicker={id:r.id,existing,target,session,where,panel,busy:false};
 const entry=pendingPicker;
 panel.querySelector('#picker-open').addEventListener('click',()=>{
  if(token!==session||pendingPicker!==entry)return;
  if(window.Telegram?.WebApp?.initData&&window.Telegram.WebApp.openLink)window.Telegram.WebApp.openLink(url.href,{try_instant_view:false});else window.open(url.href,'_blank','noopener,noreferrer');
  panel.querySelector('#picker-status').textContent='Після вибору PDF поверніться сюди.';
 });
 panel.querySelector('#picker-result').addEventListener('click',()=>void getPickerResult());
}
async function getPickerResult(){
 const p=pendingPicker;if(!p||p.busy||p.session!==token||p.where!==page||!p.panel.isConnected)return;
 p.busy=true;const out=p.panel.querySelector('#picker-status'),button=p.panel.querySelector('#picker-result');button.disabled=true;out.textContent='Перевіряємо результат…';
 try{const r=await api('google/picker/result/'+encodeURIComponent(p.id));if(pendingPicker!==p||token!==p.session||page!==p.where||!p.panel.isConnected)return;
  if(r.state==='expired'){out.textContent='Термін переходу минув. Натисніть кнопку вибору PDF ще раз.';pendingPicker=null;return;}
  if(r.state!=='done'){out.textContent='Вибір ще не завершено. Поверніться після підтвердження в браузері.';return;}
  if(r.document_id!==p.existing)throw Error('Результат не відповідає документу');
  if(!p.existing&&p.target?.isConnected)p.target.value=r.url;
  out.textContent=p.existing?'PDF підтверджено. SHA-256: '+r.document_hash.slice(0,12)+'… Якщо ще не підготовлено графічні поля, спочатку оберіть штамп. Потім зафіксуйте SHA-256.':'PDF вибрано. Тепер збережіть чернетку.';
  p.panel.querySelector('#picker-open').hidden=true;button.hidden=true;pendingPicker=null;tell('PDF підтверджено');
 }catch(e){out.textContent=e.message;}finally{p.busy=false;button.disabled=false;}
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')void getPickerResult();});
async function renderExtra(){
 if(page==='appearance'){const r=await api('appearance');frame(header('Оформлення','Персональний вигляд кабінету')+form('appearance',`<label class="field">Тема<select name="theme">${[['original','Стандартний градієнт'],['light','Світла'],['dark','Темна']].map(([k,v])=>`<option value="${k}" ${r.theme===k?'selected':''}>${v}</option>`).join('')}</select></label>`,'Зберегти'));return true;}
 if(page==='announcements'){const rows=await api('announcements');frame(header('Оголошення','Для зареєстрованих користувачів')+(allowed('announcements.create')?form('announcement',field('title','Заголовок')+'<label class="field">Текст<textarea name="body" maxlength="4000" required></textarea></label>','Опублікувати'):'')+rows.map(r=>'<div class="panel"><h2>'+E(r.title)+'</h2><p class="preserve">'+E(r.body)+'</p><small>'+E(r.created_at)+'</small>'+(allowed('announcements.archive')?btn('Архівувати','announcement-archive:'+r.id,'secondary'):'')+'</div>').join('')+(!rows.length?'<div class="empty">Оголошень немає</div>':''));return true;}
 if(page==='licenses'){
  const stateOptions=[['active','Активувати / поновити','licenses.activate'],['suspended','Призупинити','licenses.suspend'],['annulled','Анулювати','licenses.annul']].filter(x=>allowed(x[2]));
  const rows=await api('licenses');let create='';
  if(allowed('licenses.create')){docs=await api('documents');const available=docs.filter(d=>d.kind==='license'&&d.school_id&&!rows.some(l=>l.document_id===d.id));create=available.length?form('license',`<label class="field">Документ ліцензії<select name="document_id" required>${available.map(d=>`<option value="${E(d.id)}">${E(d.title)} · ${E(d.id)}</option>`).join('')}</select></label><label class="field">Тип<select name="kind"><option value="regular">Звичайна</option><option value="temporary">Тимчасова</option></select></label><label class="field">Дійсна до (обов’язково для тимчасової)<input name="expires_on" type="date"></label>`,'Створити запис'): '<div class="notice">Спочатку створіть документ типу «Внутрішня ліцензія» для закладу.</div>'+(allowed('documents.create')?btn('Новий документ','new-document'):'');}
  frame(header('Ліцензії','Внутрішній реєстр ОСУО')+'<div class="notice">Записи ОСУО не є державними ліцензіями. Активація потребує зафіксованого PDF та свіжої перевірки всіх підписів МЦО.</div>'+create+rows.map(r=>'<div class="panel"><h2>'+E(r.school_name)+'</h2>'+kv('Номер внутрішньої ліцензії',r.id)+kv('Документ',r.document_id)+kv('Стан',r.display_status)+kv('Строк дії',r.expires_on||'Без визначеної дати')+kv('Причина останньої зміни',r.reason)+(stateOptions.length&&r.state!=='annulled'?form('license-state:'+r.id,'<label class="field">Змінити стан<select name="state">'+stateOptions.map(([value,label])=>`<option value="${E(value)}">${E(label)}</option>`).join('')+'</select></label><label class="field">Причина (для призупинення/анулювання)<textarea name="reason" maxlength="1000"></textarea></label>','Зберегти стан'):'')+'</div>').join('')+(!rows.length?'<div class="empty">Внутрішніх ліцензій немає</div>':''));return true;
 }
 if(page==='pdf-template-new'||page.startsWith('pdf-template-edit:')){if(user.role!=='head'){frame(header('Доступ обмежено'));return true;}const t=page==='pdf-template-new'?null:(await api('templates')).find(x=>x.id===page.split(':')[1]&&isPDFTemplate(x));if(page!=='pdf-template-new'&&!t)throw Error('PDF-шаблон не знайдено');await renderPDFEditor(t);return true;}
 if(page==='templates'||page.startsWith('template-edit:')||page.startsWith('template-generate:')||page==='template-new'){
  const rows=await api('templates');
  if(page==='templates'){frame(header('Шаблони документів','Змінні поля та створення PDF у Google Drive')+(user.role==='head'?btn('Створити PDF-шаблон','pdf-template-new'):'')+(allowed('templates.create')?btn('Створити текстовий шаблон','template-new','secondary'):'')+rows.map(t=>'<div class="panel"><h2>'+E(t.title)+'</h2>'+kv('Поля',templateKeys(t).join(', '))+(isPDFTemplate(t)?'<p class="notice">PDF · візуальний шаблон</p>':'<pre class="paper preserve">'+E(t.body)+'</pre>')+(isPDFTemplate(t)?(user.role==='head'?btn('Редагувати PDF-поля','pdf-template-edit:'+t.id):''):(allowed('templates.edit')?btn('Редагувати','template-edit:'+t.id):''))+(allowed('templates.archive')?btn('Архівувати','template-archive:'+t.id,'secondary'):'')+(user.role==='head'?btn('Сформувати документ','template-generate:'+t.id):'')+'</div>').join('')+(!rows.length?'<div class="empty">Шаблонів ще немає</div>':''));return true;}
  const t=page==='template-new'?null:rows.find(r=>r.id===page.split(':')[1]);if(page!=='template-new'&&!t)throw Error('Шаблон не знайдено');
  if(page.startsWith('template-edit:')&&isPDFTemplate(t)){page='pdf-template-edit:'+t.id;return renderExtra();}
  if(page.startsWith('template-generate:')){schools=await api('schools');frame(header('Сформувати документ',t.title)+ (isPDFTemplate(t)?'<div class="notice">Текст буде вставлено у виділені поля оригінального PDF. Нову копію буде збережено у Google Drive. Перевірте її перед підписанням.</div>':'<div class="notice">Google створить редагований документ і PDF у вашому Drive. В ОСУО збережеться посилання на PDF. Перевірте файл перед надсиланням.</div>')+form('template-generate',field('title','Назва документа')+field('number','Номер документа')+schoolSelect()+templateKeys(t).map(k=>`<label class="field">${E(k)}<input name="value:${E(k)}" maxlength="2000" required></label>`).join(''),(isPDFTemplate(t)?'Сформувати PDF':'Створити Google Docs та PDF'))+btn('Назад','templates','secondary'));return true;}
  const body=t?.body||'НАКАЗ\n\n{{назва_закладу}}\n\nДата: {{дата}}\n\n{{текст_рішення}}';
  frame(header(t?'Редагування шаблону':'Новий шаблон')+form('template',`<label class="field">Назва шаблону<input name="title" maxlength="160" value="${E(t?.title||'')}" required></label>`+selectKind(t?.kind)+`<div class="toolbar"><button type="button" data-go="insert-field">+ Додати змінне поле</button></div><label class="field">Текст шаблону<textarea name="body" maxlength="12000" rows="12" required>${E(body)}</textarea></label><div class="notice">Змінні поля: <span id="templateFields"></span></div><pre id="templatePreview" class="paper preserve"></pre>`,'Зберегти шаблон')+btn('Назад','templates','secondary'));document.querySelector('[data-form="template"] textarea').addEventListener('input',templatePreview);templatePreview();return true;
 }
 return false;
}

// Step 86: new internal workflows, existing Liquid Glass classes retained.
const registryKinds=['applications','certificates','extracts','contracts','joins','inspections','violations','warnings','incoming','appeals','tasks','leadership'];
const schoolPages=['credential','customModules','mySchool','seals',...registryKinds.filter(x=>x!=='leadership'),'announcements','appearance'];
const applicantPages=['customModules','applications','appeals','joins','announcements','appearance'];
for(const k of [...registryKinds,'summary','stats','blocks']){active.add(k);delegatedPages[k]=k+'.view';}
let registryArchive={},registryEdit=null,registryHistory=null;
const moduleRecordForm=(kind,r,data)=>{
 const edit=Boolean(r), staff=data.staff, options=(rows,val,label)=>rows.map(x=>`<option value="${E(x.id)}" ${x.id===val?'selected':''}>${E(label(x))}</option>`).join('');
 const school=kind==='applications'&&director110()&&!edit&&data.schools.length===1?kv('Заклад',data.schools[0].name)+'<input type="hidden" name="school_id" value="'+E(data.schools[0].id)+'">':edit?`<input type="hidden" name="school_id" value="${E(r.school_id||'')}">`:`<label class="field">Заклад<select name="school_id" ${!['applications','appeals'].includes(kind)?'required':''}><option value="">${['applications','appeals'].includes(kind)?'Без прив’язки до закладу':'Оберіть заклад'}</option>${options(data.schools,'',x=>x.name)}</select></label>`;
 const canLink=staff&&(data.documents.length||r?.document_id);
 const doc=canLink?`<label class="field">Документ із реєстру<select name="document_id" ${kind==='incoming'?'required':''}><option value="">Не прив’язано</option>${r?.document_id&&!data.documents.some(x=>x.id===r.document_id)?`<option selected value="${E(r.document_id)}">${E(r.document_id)} (поточний)</option>`:''}${options(data.documents,r?.document_id,x=>x.id+' · '+x.title+' · '+(x.school_id||'ОСУО'))}</select></label>`:'';
 const target=staff&&['joins','leadership'].includes(kind)?`<label class="field">Telegram ID кандидата<input ${edit?'readonly':''} name="target_id" pattern="[1-9][0-9]{0,19}" required value="${E(r?.target_id||'')}"></label>`:'';
 const relLabel={violations:'Номер перевірки',warnings:'Номер порушення',leadership:'Номер договору про приєднання'}[kind];
 const related=staff&&relLabel?`<label class="field">${E(relLabel)}<input ${edit?'readonly':''} ${kind==='leadership'?'required':''} name="related_id" value="${E(r?.related_id||'')}"></label>`:'';
 return form(edit?'registry-edit:'+kind+':'+r.id:'registry-create:'+kind, (edit?`<input type="hidden" name="revision" value="${r.revision}">`:'')+`<label class="field">Назва<input name="title" required maxlength="240" value="${E(r?.title||'')}"></label><label class="field">Опис / зміст<textarea name="details" maxlength="6000" rows="4">${E(r?.details||'')}</textarea></label>`+school+doc+target+related+`<label class="field">${kind==='certificates'?'Дійсна до':'Строк / дата'}<input name="due_on" type="date" ${kind==='certificates'?'required':''} value="${E(r?.due_on||'')}"></label>`,edit?'Зберегти зміни':'Створити запис');
};
async function renderRegistry(){
 const kind=page;
 if(kind==='summary'){const r=await api('module-summary');frame(header('Зведений витяг','Внутрішні відомості ОСУО · не державний витяг')+`<div class="hero"><h2>Закладів: ${r.schools.length}</h2><p>Сформовано: ${E(r.generated_at)}</p></div>`+r.schools.map(x=>'<div class="panel">'+kv('Заклад',x.name)+kv('Номер',x.id)+kv('Стан',x.status)+kv('Документів поза архівом',String(x.document_count))+'</div>').join('')+(user.role==='head'?btn('Сформувати PDF зведеного витягу','templates','secondary'):'')+btn('Оновити','summary','secondary'));return true;}
 if(kind==='stats'){const r=await api('module-stats');frame(header('Статистика','Поточні дані з бази ОСУО')+'<div class="grid">'+Object.entries(r.totals).map(([k,v])=>'<div class="panel">'+kv(modules[k]?.[0]||k,String(v))+'</div>').join('')+'</div>'+registryKinds.map(k=>'<div class="panel"><h2>'+E(modules[k][0])+'</h2>'+kv('Записів',String(r.records.filter(x=>x.kind===k).reduce((n,x)=>n+Number(x.n),0)))+r.records.filter(x=>x.kind===k).map(x=>kv(r.labels[x.state]||x.state,String(x.n))).join('')+'</div>').join(''));return true;}
 if(kind==='blocks'){const [rows,history]=await Promise.all([api('module-blocks'),api('module-block-history')]);frame(header('Блокування користувачів','Керує лише голова ОСУО; блокування завершує активні сесії.')+rows.map(r=>'<div class="panel">'+kv('Ім’я',r.name)+kv('Telegram ID',r.telegram_id)+kv('Роль',roleLabel(r.role))+kv('Стан',r.blocked?'Заблоковано':'Активний')+(user.role==='head'&&r.role!=='head'?form('registry-block:'+r.telegram_id,`<input type="hidden" name="blocked" value="${r.blocked?'false':'true'}"><label class="field">Причина<textarea name="reason" minlength="5" maxlength="1000" required></textarea></label>`,r.blocked?'Розблокувати':'Заблокувати'):'')+'</div>').join('')+'<h2>Історія блокувань</h2>'+history.map(r=>'<div class="panel">'+kv('Telegram ID',r.target_id)+kv('Дія',r.blocked?'Заблоковано':'Розблоковано')+kv('Причина',r.reason)+kv('Дата',r.created_at)+'</div>').join(''));return true;}
 if(!registryKinds.includes(kind))return false;
 const archived=Boolean(registryArchive[kind]), data=await api('modules/'+kind+'?archived='+archived);
 const labels=data.labels; const row=data.rows.find(r=>registryEdit===r.id);
 const history=registryHistory&&data.rows.some(r=>r.id===registryHistory)?await api('modules/'+kind+'/'+encodeURIComponent(registryHistory)+'/history'):null;
 let info='Внутрішній реєстр ОСУО. PDF зберігаються у вашому Google Drive.';
 if(['certificates','extracts','contracts','joins','incoming'].includes(kind))info+=' Для видачі / активації необхідний PDF із реєстру та актуальні підтверджені підписи МЦО.';
 if(kind==='leadership')info+=' Застосувати зміну може лише голова після активного договору про приєднання, підписаного головою і кандидатом.';
 frame(header(modules[kind][0],info)+(kind==='applications'&&on110('routes')&&user.role!=='applicant'?btn('Погодження','routes','secondary'):'')+(user.role==='head'&&!archived?btn('Сформувати PDF за шаблоном','templates','secondary'):'')+('<div class="tabs">'+btn('Реєстр','registry-tab:main',!archived?'primary':'secondary')+btn('Архів','registry-tab:archive',archived?'primary':'secondary')+'</div>')+(!archived&&data.can_create&&!row?moduleRecordForm(kind,null,data):'')+(row&&row.can_edit?'<div class="panel"><h2>Редагування '+E(row.id)+'</h2>'+moduleRecordForm(kind,row,data)+btn('Скасувати редагування','registry-edit-cancel','secondary')+'</div>':'')+data.rows.map(r=>'<div class="panel"><h2>'+E(r.title)+'</h2>'+kv('Номер',r.id)+kv('Заклад',r.school_name)+kv('Стан',r.display_state)+(r.route?kv('Погодження',phase110[r.route]):'')+(r.due_on?kv('Строк / дата',r.due_on)+(r.overdue?'<p class="notice">Строк минув</p>':''):'')+(r.document_id?kv('Документ реєстру',r.document_id)+(allowed('documents.view')?btn('Переглянути документ','doc:'+r.document_id,'secondary'):''):'')+(r.document_url?`<a href="${E(r.document_url)}" target="_blank" rel="noopener noreferrer">Відкрити PDF у Google Drive</a><p class="fineprint">Доступ до файла визначає власник Google Drive.</p>`:'')+(r.target_id?kv('Кандидат',r.target_id):'')+(r.related_id?kv('Пов’язаний запис',r.related_id):'')+'<p class="preserve">'+E(r.details)+'</p>'+(r.note?kv('Остання примітка / відповідь',r.note):'')+kv('Оновлено',r.updated_at)+(r.allowed_states.length?form('registry-state:'+kind+':'+r.id,`<input type="hidden" name="revision" value="${r.revision}"><label class="field">Наступний стан<select name="state">${r.allowed_states.map(s=>`<option value="${E(s)}">${E(labels[s]||s)}</option>`).join('')}</select></label><label class="field">Причина / відповідь<textarea name="note" maxlength="2000"></textarea></label>`,'Зберегти стан'):'')+(r.can_edit?btn('Редагувати','registry-edit:'+r.id,'secondary'):'')+(r.can_archive?btn(archived?'Відновити':'Архівувати','registry-archive:'+kind+':'+r.id+':'+r.revision+':'+(archived?'false':'true'),'secondary'):'')+btn('Історія станів','registry-history:'+r.id,'secondary')+(registryHistory===r.id&&history?'<div class="list">'+(history.length?history.map(h=>'<div class="panel">'+kv('Перехід',(labels[h.old_state]||h.old_state)+' → '+(labels[h.new_state]||h.new_state))+kv('Примітка',h.note)+kv('Дата',h.created_at)+'</div>').join(''):'<p>Змін стану ще немає.</p>')+'</div>':'')+'</div>').join('')+(!data.rows.length?'<div class="empty">Записів немає</div>':'')+btn('Оновити',kind,'secondary'));
 return true;
}
async function registryClick(k,b){
 if(!k.startsWith('registry-'))return false;
 if(k.startsWith('registry-tab:')){registryArchive[page]=k.endsWith(':archive');registryEdit=null;registryHistory=null;}
 else if(k==='registry-edit-cancel'){registryEdit=null;}
 else if(k.startsWith('registry-edit:')){registryEdit=k.slice(14);}
 else if(k.startsWith('registry-history:')){registryHistory=k.slice(17);}
 else if(k.startsWith('registry-archive:')){const [,kind,id,revision,archived]=k.split(':');if(!confirm(archived==='true'?'Архівувати запис?':'Відновити запис?'))return true;b.disabled=true;try{await api('modules/'+kind+'/'+encodeURIComponent(id)+'/archive',{revision:Number(revision),archived:archived==='true'});tell('Збережено');}finally{b.disabled=false;}}
 await render();return true;
}
async function registrySubmit(key,d){
 if(!key.startsWith('registry-'))return false;
 const [action,kind,id]=key.split(':');
 if(action==='registry-block'){if(!confirm(d.blocked==='true'?'Заблокувати обліковий запис та завершити його сесії?':'Розблокувати обліковий запис?'))return true;await api('module-blocks/'+encodeURIComponent(kind),{blocked:d.blocked==='true',reason:d.reason});}
 else if(action==='registry-state'){if(['applied','active','issued','terminated','revoked','cancelled'].includes(d.state)&&!confirm('Підтвердити зміну стану?'))return true;await api('modules/'+kind+'/'+encodeURIComponent(id)+'/state',{state:d.state,note:d.note,revision:Number(d.revision)});}
 else {for(const field of ['school_id','document_id','target_id','related_id','due_on'])d[field]=d[field]||null;if(action==='registry-edit'){d.revision=Number(d.revision);await api('modules/'+kind+'/'+encodeURIComponent(id)+'/edit',d);registryEdit=null;}else await api('modules/'+kind,d);}
 tell('Збережено');await render();return true;
}


let roleDirectory=null;
async function renderRoles(){
 roleDirectory=await api('access/roles');const {users,schools,joins}=roleDirectory;
 const target=page.startsWith('role:')?users.find(x=>x.telegram_id===page.slice(5)):null;
 if(!target){frame(header('Ролі та призначення','Керує лише голова ОСУО')+ '<div class="panel"><p>Призначайте директора конкретного закладу, адміністратора або заступника. Нові делеговані ролі не мають повноважень за замовчуванням.</p></div>'+users.map(r=>'<div class="panel">'+kv('Користувач',r.name)+kv('Telegram ID',r.telegram_id)+kv('Роль',roleLabel(r.role))+kv('Статус',r.blocked?'Заблоковано':r.verified?'Активний':'Пошта не підтверджена')+(schools.find(s=>s.director_id===r.telegram_id)?kv('Заклад',schools.find(s=>s.director_id===r.telegram_id).name):'')+(r.role!=='head'?btn('Змінити роль','role:'+r.telegram_id):'')+(['admin','deputy'].includes(r.role)?btn('Налаштувати права','permissions:'+r.telegram_id,'secondary'):'')+'</div>').join(''));return;}
 if(target.role==='head'){page='roles';return renderRoles();}
 const choices=['applicant','deputy','admin','director'].filter(r=>(r!==target.role||r==='director')&&(r==='applicant'||target.verified&&!target.blocked));
 const available=schools.filter(s=>!s.director_id);const agreements=joins.filter(x=>x.target_id===target.telegram_id&&available.some(s=>s.id===x.school_id));
 frame(header('Змінити роль',target.name)+'<div class="panel">'+kv('Поточна роль',roleLabel(target.role))+kv('Telegram ID',target.telegram_id)+'</div>'+(!choices.length?'<p class="notice">Немає доступних змін ролі.</p>':form('role-change',`<input type="hidden" name="uid" value="${E(target.telegram_id)}"><input type="hidden" name="expected_role" value="${E(target.role)}"><label class="field">Нова роль<select name="role" id="role-choice">${choices.map(r=>`<option value="${E(r)}">${E(r==='director'&&target.role==='director'?'Директор · перевести до іншого закладу':roleLabel(r))}</option>`).join('')}</select></label><div id="role-school-fields"><label class="field">Заклад освіти<select name="school_id" id="role-school"><option value="">Оберіть заклад</option>${available.map(s=>`<option value="${E(s.id)}">${E(s.name)} · ${E(s.id)}</option>`).join('')}</select></label><label class="field">Активний договір про приєднання<select name="join_id" id="role-join"></select></label><p class="fineprint">Для заміни чинного директора відкрийте модуль «Зміна директора». Підписи голови й кандидата мають бути підтверджені в МЦО протягом останніх 5 хвилин.</p>${btn('Договори про приєднання','joins','secondary')}</div><label class="field">Причина<textarea name="reason" minlength="5" maxlength="1000" required></textarea></label><p class="notice">Зміна ролі завершить сесії користувача та скине попередні делеговані права. Відкликання директора не анулює договір чи підпис.</p>`,'Підтвердити зміну ролі'))+btn('До списку ролей','roles','secondary'));
 if(!choices.length)return;
 const role=$('role-choice'),school=$('role-school'),join=$('role-join'),fields=$('role-school-fields');
 const refresh=()=>{const isDirector=role.value==='director';fields.hidden=!isDirector;school.disabled=join.disabled=!isDirector;school.required=join.required=isDirector;join.innerHTML='<option value="">Оберіть договір</option>'+agreements.filter(a=>a.school_id===school.value).map(a=>`<option value="${E(a.id)}">${E(a.title)} · ${E(a.id)}</option>`).join('');};role.addEventListener('change',refresh);school.addEventListener('change',refresh);refresh();
}
async function submitRole(d){
 if(!confirm('Підтвердити зміну ролі? Попередні делеговані права та сесії користувача буде скинуто.'))return;
 await api('access/roles/'+encodeURIComponent(d.uid),{role:d.role,expected_role:d.expected_role,school_id:d.role==='director'?d.school_id:null,join_id:d.role==='director'?d.join_id:null,reason:d.reason});
 page=['admin','deputy'].includes(d.role)?'permissions:'+d.uid:'roles';tell('Роль змінено');await render();
}

const pdfPrefix='OSUO_PDF_V1:';
const isPDFTemplate=t=>!!t?.body?.startsWith(pdfPrefix);
function pdfSpec(t){return JSON.parse(t.body.slice(pdfPrefix.length));}
function templateKeys(t){return isPDFTemplate(t)?[...new Set(pdfSpec(t).fields.filter(f=>!f.type||f.type==='text').map(f=>f.name))]:templateFields(t.body);}
async function renderPDFEditor(t){
 const saved=t?pdfSpec(t):null;let source=saved?.source||null,fields=saved?.fields.map(f=>({...f}))||[],index=0,count=0,selected=-1,drag=null,busy=false,pageW=0,pageH=0;
 const editorPage=page;
 frame(header(t?'Редагування PDF-шаблону':'Новий PDF-шаблон','Візуальний редактор · Canva / PDF')+`<div class="panel"><form id="pdf-editor"><label class="field">Назва шаблону<input name="title" required maxlength="160" value="${E(t?.title||'')}"></label>${selectKind(t?.kind)}<label class="field">Оригінал PDF (до 8 МБ, до 20 сторінок)<input type="file" id="pdf-file" accept="application/pdf,.pdf"></label><p class="fineprint">Оригінал завантажується у ваш Google Drive. Залиште порожні місця у Canva, де потрібен змінний текст.</p><button type="button" id="pdf-upload" class="secondary">Завантажити PDF</button><div id="pdf-status" role="status" class="notice">${t?'Завантаження шаблону…':'Спочатку оберіть PDF.'}</div><div id="pdf-controls" hidden><div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin:12px 0"><button type="button" id="pdf-prev" class="secondary">←</button><span id="pdf-page-number"></span><button type="button" id="pdf-next" class="secondary">→</button></div><p class="fineprint">Проведіть пальцем або мишкою по вільній області PDF. Натисніть на поле для редагування.</p><div id="pdf-stage" style="position:relative;width:100%;background:white;touch-action:none;user-select:none;overflow:hidden;outline:1px solid #a5b9c3;border-radius:8px"><img id="pdf-image" draggable="false" alt="Сторінка PDF" style="width:100%;height:auto;display:block;pointer-events:none"><div id="pdf-overlay" style="position:absolute;inset:0"></div></div><div style="margin:12px 0" id="pdf-field-list"></div><div id="pdf-field-edit" hidden><label class="field">Тип поля<select id="pdf-type"><option value="text">Текст</option><option value="qr">QR перевірки ОСУО</option><option value="mco_qr">QR підпису МЦО (квадрат)</option><option value="seal">Печатка</option><option value="stamp">Штамп (квадрат)</option></select></label><p class="fineprint">QR МЦО: квадрат від 25 мм (довгі посилання можуть потребувати більшого поля). Після підтвердження QR з’явиться в окремій копії; оригінал не змінюється. Поля не повинні перекриватися.</p><div id="pdf-qr-controls100" hidden><label class="field">Сторона квадрата (мм)<input id="pdf-qr-mm100" type="number" min="25" step="0.5"></label><p class="fineprint" id="pdf-qr-dim100"></p><label class="field" id="pdf-slot-wrap100">Підписант<select id="pdf-slot100"><option value="0">Автоматично · наступний вільний</option>${Array.from({length:40},(_,i)=>'<option value="'+(i+1)+'">Підписант № '+(i+1)+'</option>').join('')}</select></label><p class="fineprint">Номери відповідають порядку створення запитів МЦО (при однаковому часі — ID запиту). Для явно заданого номера потрібен відповідний підтверджений запит.</p></div><label class="field">Гарнітура<select id="pdf-font"><option value="regular">e-Ukraine Regular</option><option value="medium">e-Ukraine Medium</option><option value="bold">e-Ukraine Bold</option><option value="head">e-Ukraine Head</option></select></label><label class="field">Назва змінного поля<input id="pdf-name" maxlength="50"></label><label class="field">Розмір шрифту (pt)<input type="number" id="pdf-size" min="6" max="72" step="1"></label><label class="field">Вирівнювання<select id="pdf-align"><option value="left">Ліворуч</option><option value="center">По центру</option><option value="right">Праворуч</option></select></label><button type="button" id="pdf-remove" class="secondary">Видалити поле</button></div></div><button type="submit" id="pdf-save" disabled>Зберегти PDF-шаблон</button></form></div>`+btn('До шаблонів','templates','secondary'));
 const stage=$('pdf-stage'),overlay=$('pdf-overlay'),image=$('pdf-image'),formEl=$('pdf-editor'),status=$('pdf-status'),controls=$('pdf-controls'),save=$('pdf-save');
 const alive=()=>page===editorPage&&document.contains(formEl);
 function setBusy(v){busy=v;for(const id of ['pdf-upload','pdf-prev','pdf-next','pdf-file'])$(id).disabled=v;save.disabled=v||!source||!fields.length;}
 function refresh(){
  if(!alive())return;
  $('pdf-page-number').textContent=`Сторінка ${index+1} з ${count}`;
  $('pdf-prev').disabled=busy||index===0;$('pdf-next').disabled=busy||index>=count-1;
  overlay.innerHTML='';
  fields.forEach((f,i)=>{if(f.page!==index)return;const el=document.createElement('div');el.dataset.box=String(i);el.textContent=(f.type&&f.type!=='text'?({qr:'QR · ',mco_qr:'QR МЦО · ',seal:'Печатка · ',stamp:'Штамп · '}[f.type]||''):'')+f.name+(f.type==='mco_qr'&&f.signer_slot?' · №'+f.signer_slot:'');Object.assign(el.style,{position:'absolute',left:`${f.x*100}%`,top:`${f.y*100}%`,width:`${f.w*100}%`,height:`${f.h*100}%`,border:`2px solid ${i===selected?'#075985':'#0891b2'}`,background:i===selected?'#7dd3fc66':'#a5f3fc55',color:'#083344',fontSize:'12px',lineHeight:'1.1',overflow:'hidden',boxSizing:'border-box',cursor:'pointer'});overlay.appendChild(el);});
  const list=$('pdf-field-list');list.innerHTML=`<h3>Поля (${fields.length}/40)</h3>`;
  fields.forEach((f,i)=>{const b=document.createElement('button');b.type='button';b.className='secondary';b.style.margin='4px';b.textContent=`${f.name} · ${f.page<0?'додатковий аркуш':('ст. '+(f.page+1))}`;b.onclick=async()=>{if(busy)return;try{if(index!==f.page)await load(f.page);selected=i;refresh();}catch(e){tell(e.message);}};list.appendChild(b);});
  const f=fields[selected];$('pdf-field-edit').hidden=!f;
  if(f){$('pdf-type').value=f.type||'text';$('pdf-font').value=f.font||'regular';$('pdf-font').disabled=(f.type||'text')!=='text';$('pdf-size').disabled=$('pdf-font').disabled;$('pdf-align').disabled=$('pdf-font').disabled;$('pdf-name').value=f.name;$('pdf-size').value=f.size;$('pdf-align').value=f.align;}
  const qrField=f&&['qr','mco_qr'].includes(f.type)&&f.page===index;
  $('pdf-qr-controls100').hidden=!qrField;
  if(qrField&&pageW&&pageH){
   const mm=Math.min(f.w*pageW,f.h*pageH)*25.4/72;
   $('pdf-qr-mm100').value=Number(mm.toFixed(1));$('pdf-qr-mm100').min=f.type==='mco_qr'?25:23;
   $('pdf-qr-mm100').max=Number((Math.min((1-f.x)*pageW,(1-f.y)*pageH)*25.4/72).toFixed(1));
   $('pdf-qr-dim100').textContent='Фактичний розмір: '+mm.toFixed(1)+' мм';
   $('pdf-slot-wrap100').hidden=f.type!=='mco_qr';$('pdf-slot100').value=f.signer_slot||0;
  }
  save.disabled=busy||!source||!fields.length;
 }
 async function show(r,n){if(!alive())return;index=n;count=r.pages;pageW=r.width;pageH=r.height;image.src='data:image/png;base64,'+r.image;await image.decode();if(!alive())return;controls.hidden=false;status.textContent='PDF підключено. Виділіть області змінного тексту.';refresh();}
 async function load(n){if(!source||busy)return;setBusy(true);try{const r=await api('pdf-templates/preview/'+n,source);await show(r,n);}finally{if(alive()){setBusy(false);refresh();}}}
 $('pdf-upload').onclick=async()=>{const file=$('pdf-file').files[0];if(!file)return tell('Оберіть PDF');if(file.size>8000000)return tell('Максимум 8 МБ');if(source&&fields.length&&!confirm('Заміна PDF скине всі виділені поля. Продовжити?'))return;setBusy(true);status.textContent='Завантаження у Google Drive…';try{const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.onerror=()=>reject(Error('Не вдалося прочитати файл'));reader.readAsDataURL(file);});const r=await api('pdf-templates/source',{name:file.name.slice(0,160),data});if(!alive())return;source=r.source;fields=[];selected=-1;await show(r,0);}catch(e){if(alive())status.textContent=e.message;tell(e.message);}finally{if(alive()){setBusy(false);refresh();}}};
 $('pdf-prev').onclick=()=>load(index-1).catch(e=>tell(e.message));$('pdf-next').onclick=()=>load(index+1).catch(e=>tell(e.message));
 function point(e){const r=stage.getBoundingClientRect();return {x:Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y:Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))};}
 overlay.onpointerdown=e=>{if(busy||!source||!e.isPrimary||e.button!==0)return;if(e.target.dataset.box!==undefined){selected=Number(e.target.dataset.box);refresh();return;}if(fields.length>=40)return tell('Максимум 40 полів');e.preventDefault();const start=point(e),el=document.createElement('div');Object.assign(el.style,{position:'absolute',border:'2px dashed #075985',background:'#a5f3fc66',pointerEvents:'none'});overlay.appendChild(el);drag={start,el,id:e.pointerId};overlay.setPointerCapture(e.pointerId);};
 overlay.onpointermove=e=>{if(!drag||drag.id!==e.pointerId)return;const p=point(e),a=drag.start;Object.assign(drag.el.style,{left:`${Math.min(a.x,p.x)*100}%`,top:`${Math.min(a.y,p.y)*100}%`,width:`${Math.abs(a.x-p.x)*100}%`,height:`${Math.abs(a.y-p.y)*100}%`});};
 overlay.onpointerup=e=>{if(!drag||drag.id!==e.pointerId)return;const a=drag.start,p=point(e);drag.el.remove();drag=null;const w=Math.abs(a.x-p.x),h=Math.abs(a.y-p.y);if(w<.01||h<.008)return;let n=fields.length+1;while(fields.some(f=>f.name===`Поле ${n}`))n++;fields.push({name:`Поле ${n}`,page:index,x:Math.min(a.x,p.x),y:Math.min(a.y,p.y),w,h,size:12,align:'left'});selected=fields.length-1;refresh();};
 overlay.onpointercancel=()=>{drag?.el.remove();drag=null;};
 $('pdf-type').onchange=()=>{if(fields[selected]){const f=fields[selected];f.type=$('pdf-type').value;if(['qr','mco_qr','stamp'].includes(f.type)){const ratio=stage.clientWidth/stage.clientHeight;if(ratio>0){const side=Math.min(Math.max(f.w*ratio,f.h), (1-f.x)*ratio,1-f.y);f.w=side/ratio;f.h=side;}if(f.type==='mco_qr'){f.name='QR підпису МЦО';tell('Задайте розмір QR від 25 мм і номер підписанта.');}else if(f.type==='qr')f.name='QR ОСУО';else f.name='Штамп';}refresh();}};
 $('pdf-qr-mm100').onchange=()=>{const f=fields[selected];if(!f||!pageW||!pageH)return;const input=$('pdf-qr-mm100'),v=Number(input.value),min=f.type==='mco_qr'?25:23,pt=v*72/25.4;if(!Number.isFinite(v)||v<min||pt>Math.min((1-f.x)*pageW,(1-f.y)*pageH)+1e-6){tell('Розмір не вміщується або менший за мінімальний. Перемістіть поле, видаливши його і виділивши нове.');refresh();return;}f.w=pt/pageW;f.h=pt/pageH;refresh();};
 $('pdf-slot100').onchange=()=>{const f=fields[selected];if(f&&f.type==='mco_qr'){f.signer_slot=Number($('pdf-slot100').value);refresh();}};
 $('pdf-font').onchange=()=>{if(fields[selected]){fields[selected].font=$('pdf-font').value;refresh();}};
 $('pdf-name').onchange=()=>{if(fields[selected]){const value=$('pdf-name').value.trim();if(!value){tell('Укажіть назву поля');refresh();return;}fields[selected].name=value;refresh();}};
 $('pdf-size').onchange=()=>{if(fields[selected]){fields[selected].size=Math.max(6,Math.min(72,Number($('pdf-size').value)||12));refresh();}};
 $('pdf-align').onchange=()=>{if(fields[selected]){fields[selected].align=$('pdf-align').value;refresh();}};
 $('pdf-remove').onclick=()=>{if(fields[selected]){fields.splice(selected,1);selected=-1;refresh();}};
 formEl.onsubmit=async e=>{e.preventDefault();e.stopPropagation();if(busy||!source||!fields.length)return;setBusy(true);try{const d=Object.fromEntries(new FormData(formEl));await api('pdf-templates/save/'+encodeURIComponent(t?.id||'new'),{title:d.title,kind:d.kind,source,fields});if(alive()){page='templates';tell('PDF-шаблон збережено');await render();}}catch(e){tell(e.message);}finally{if(alive()){setBusy(false);refresh();}}};
 if(source){try{await load(0);}catch(e){status.textContent=e.message;}}
}

async function normalizeSealImage(file){
 if(!file?.size||file.size>15_000_000)throw Error('Оберіть PNG або JPG/JPEG до 15 МБ');
 const signature=new Uint8Array(await file.slice(0,8).arrayBuffer());
 const png=[137,80,78,71,13,10,26,10].every((v,i)=>signature[i]===v);
 const jpeg=signature[0]===255&&signature[1]===216&&signature[2]===255;
 if(!png&&!jpeg)throw Error('Підтримуються лише PNG та JPG/JPEG');
 const url=URL.createObjectURL(new Blob([file],{type:png?'image/png':'image/jpeg'}));
 try{
  const img=new Image();img.src=url;
  try{await img.decode()}catch{throw Error('Не вдалося відкрити зображення')}
  const w=img.naturalWidth,h=img.naturalHeight;
  if(!w||!h||w*h>25_000_000)throw Error('Зображення завелике: максимум 25 млн пікселів. Зменшіть його в Canva.');
  const canvas=document.createElement('canvas');const ctx=canvas.getContext('2d');
  if(!ctx)throw Error('Браузер не підтримує обробку зображень');
  for(const limit of [450,400,350,300,250,200,160,128]){
   const scale=Math.min(1,limit/Math.max(w,h));canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));
   ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(img,0,0,canvas.width,canvas.height);
   const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
   if(blob&&blob.size<=250000){
    return await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(String(r.result).split(',')[1]);r.onerror=()=>reject(Error('Не вдалося прочитати зображення'));r.readAsDataURL(blob)});
   }
  }
  throw Error('Не вдалося зменшити зображення. Спробуйте простіший файл печатки.');
 }finally{URL.revokeObjectURL(url)}
}

async function renderSeals(){
 const rows=await api('seals');const own=user.role==='director';let schoolRows=[];try{schoolRows=await api('schools')}catch(e){if(own)throw e;}
 frame(header('Штампи і печатки','Внутрішні графічні позначки ОСУО · не КЕП')+((own||allowed('seals.create'))?`<div class="panel"><form id="seal-create"><label class="field">Назва<input name="title" required maxlength="100"></label><label class="field">Тип<select name="kind"><option value="seal">Печатка</option><option value="stamp">Штамп</option></select></label><label class="field">Заклад<select name="school_id" ${own?'required':''}>${own?'':'<option value="">ОСУО</option>'}${schoolRows.map(s=>`<option value="${E(s.id)}">${E(s.name)}</option>`).join('')}</select></label><label class="field">Зображення PNG або JPG/JPEG<input name="image" type="file" accept="image/png,image/jpeg,.png,.jpg,.jpeg" required></label><p class="fineprint">До 15 МБ, до 25 млн пікселів. ОСУО автоматично зменшить файл і збереже його як PNG. Прозорість PNG зберігається; білий фон JPG не видаляється.</p><button type="submit" class="primary full">Додати печатку / штамп</button></form></div>`:'')+`<div class="grid">${rows.map(r=>`<div class="panel"><img loading="lazy" decoding="async" alt="${E(r.title)}" src="data:image/png;base64,${E(r.png)}" style="width:100%;height:110px;object-fit:contain;background:#fff;border-radius:12px"><h3>${E(r.title)}</h3><p class="fineprint">${E(r.school_id||'ОСУО')} · ${r.kind==='seal'?'Печатка':'Штамп'}</p>${own||allowed('seals.archive')?`<button type="button" class="secondary" data-seal-archive="${E(r.id)}">Архівувати</button>`:''}</div>`).join('')}</div>`+(!rows.length?'<div class="empty">Печаток ще немає</div>':''));
 const f=$('seal-create');if(f)f.onsubmit=async e=>{e.preventDefault();const d=new FormData(f),file=d.get('image'),b=f.querySelector('button');b.disabled=true;try{const data=await normalizeSealImage(file);await api('seals',{title:d.get('title'),school_id:d.get('school_id')||null,kind:d.get('kind'),data});tell('Збережено');await render();}catch(e){tell(e.message||'Не вдалося обробити зображення')}finally{b.disabled=false}};
 document.querySelectorAll('[data-seal-archive]').forEach(b=>b.onclick=async()=>{if(!confirm('Архівувати графічну позначку? Готові PDF не зміняться.'))return;b.disabled=true;try{await api('seals/'+encodeURIComponent(b.dataset.sealArchive)+'/archive',{});await render()}catch(e){tell(e.message)}finally{b.disabled=false}});
}
function signatureStatus(d,requests){if(!requests.length)return d.status;if(requests.some(r=>r.remote_status==='cancelled'||r.signature_valid===0))return 'Є скасований або недійсний підпис';if(requests.every(r=>r.remote_status==='signed'&&Number(r.signature_valid)===1))return 'Підписи МЦО підтверджено · остання синхронізація';return 'Очікує підписів МЦО';}
function signatureCopyPanel(g,d,requests){
 if(user.role!=='head'||!requests.length)return '';
 const allSigned=requests.every(r=>r.remote_status==='signed'&&Number(r.signature_valid)===1);
 const fresh=allSigned&&requests.every(r=>{const age=Date.now()-Date.parse(r.checked_at);return age>=-30000&&age<=300000;});
 const c=g.signature_copy;
 return '<div class="panel"><h2>Підтвердження МЦО та Google Диск</h2><p class="notice">Підписується незмінний оригінал PDF. Копія з QR МЦО — окремий непідписаний файл для перегляду.</p>'+btn(d.archived_at?'Оновити статус підписів МЦО':'Оновити підписи та сформувати копію','document-sync:'+d.id,'secondary')+(fresh&&!d.archived_at?btn('Сформувати копію з QR МЦО','signature-copy:'+d.id):'<p class="fineprint">Для формування копії потрібні всі підтверджені підписи та синхронізація за останні 5 хвилин.</p>')+(c?`<p>Створено: ${E(c.created_at)}</p><a href="${E(c.url)}" target="_blank" rel="noopener noreferrer">Відкрити копію з QR МЦО на Google Диску</a>`+btn('Переглянути копію з QR МЦО','preview-copy:'+d.id,'secondary')+'<div id="signature-copy-preview"></div><p class="fineprint">Копія відображає історичний стан. Актуальність підпису перевіряйте в МЦО.</p>':'')+'</div>';
}
function graphicsPanel(g,d){
 if(!g.fields.length)return user.role==='head'&&d.status==='Чернетка'&&!d.archived_at?'<div class="notice">Цей документ не має графічних полів. Для штампа у PDF створіть шаблон з полем «Штамп» та «QR підпису МЦО».</div>':'';
 if(g.prepared)return '<div class="notice">Штамп / печатка та QR перевірки зафіксовані. Перегляньте PDF, потім передайте його на підпис. QR МЦО з’явиться в окремій копії після підтвердження.</div>';
 if(d.archived_at||d.status!=='Чернетка')return '';
 if(user.role!=='head')return '<div class="notice">Голова має підготувати графічні поля до підписання.</div>';
 const isQR=f=>['qr','mco_qr'].includes(f.type), choices=f=>g.seals.filter(r=>r.kind===f.type||f.type==='stamp');
 return `<form data-form="graphics-prepare" class="panel"><h2>Поставити штамп / печатку</h2><p>Спочатку перегляньте PDF, потім виберіть графічні позначки нижче. QR ОСУО створюється автоматично. Вибір фіксується до підписання; після цього оригінал не змінюється. Якщо шаблон не має поля штампа, буде додано окремий аркуш внутрішньої позначки.</p>${g.fields.map((f,i)=>isQR(f)?`<p class="notice">${f.type==='mco_qr'?'QR підпису МЦО · після підтвердження в копії':'QR перевірки ОСУО'} · ${E(f.name)} · ${f.page<0?'додатковий аркуш':('ст. '+(f.page+1))}</p>`:`<fieldset style="border:0;margin:12px 0;padding:0"><legend>${E(f.name)} · ${f.page<0?'додатковий аркуш':('ст. '+(f.page+1))}</legend><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:10px">${choices(f).map(r=>`<label style="border:1px solid #96adb6;border-radius:16px;padding:8px;cursor:pointer;display:block"><img loading="lazy" decoding="async" alt="${E(r.title)}" src="data:image/png;base64,${E(r.png)}" style="height:95px;width:100%;object-fit:contain;background:white;border-radius:9px"><input type="radio" name="seal:${i}" value="${E(r.id)}" required> ${E(r.title)}<small> · ${r.kind==='seal'?'Печатка':'Штамп'}</small></label>`).join('')||'<p>Немає відповідних позначок. Додайте їх у модулі «Штампи і печатки».</p>'}</div></fieldset>`).join('')}<button type="submit" class="primary full" ${g.fields.some(f=>!isQR(f)&&!choices(f).length)?'disabled':''}>${g.fields.some(f=>!isQR(f))?'Поставити штамп і підготувати PDF':'Підготувати PDF'}</button></form>`;
}
async function showDocumentPreview(id,copy=false){
 const pane=$(copy?'signature-copy-preview':'document-preview');if(!pane)return;let index=0,count=1;const load=async n=>{pane.innerHTML='<p>Завантаження сторінки PDF…</p>';try{const r=await api('documents/'+encodeURIComponent(id)+(copy?'/signature-copy/preview/':'/preview/')+n);if(!document.contains(pane))return;index=n;count=r.pages;pane.innerHTML=`<h3>${copy?'Непідписана копія з QR МЦО':'Перегляд оригіналу PDF'} · ${index+1} / ${count}</h3><img alt="Сторінка ${index+1}" src="data:image/png;base64,${E(r.image)}" style="display:block;width:100%;height:auto;background:white;border-radius:8px"><p class="fineprint" style="overflow-wrap:anywhere">SHA-256: ${E(r.sha256)}</p><div class="toolbar"><button type="button" id="${copy?'copy-prev':'doc-prev'}" class="secondary" ${index===0?'disabled':''}>←</button><button type="button" id="${copy?'copy-next':'doc-next'}" class="secondary" ${index===count-1?'disabled':''}>→</button></div>`;$(copy?'copy-prev':'doc-prev').onclick=()=>load(index-1);$(copy?'copy-next':'doc-next').onclick=()=>load(index+1);}catch(e){pane.textContent=e.message}};await load(0);
}

// OSUO 100: data-driven registries and internal credential verification.
const roles100=['deputy','admin','director','applicant'];
const fieldTypes100={text:'Короткий текст',textarea:'Довгий текст',number:'Число',date:'Дата',select:'Список варіантів'};
let customOffset100=0,customData100=null;
const credentialAllowed100=()=>['head','deputy','admin','director'].includes(user?.role);
const attr100=v=>E(v??'');
function internalNote100(){return '<p class="fineprint">Внутрішня система ОСУО · не державний документ і не посвідчення особи.</p>';}
function credentialCard100(r,verified=false){return '<article class="credential100"><div class="cred-brand100"><div class="cred-logo100">'+icon('school')+'</div><div><b>ОСУО</b><small>Внутрішнє посвідчення</small></div></div><div class="cred-avatar100">'+icon('user')+'</div><h2>'+E(r.name)+'</h2><p>'+E(r.role)+'</p>'+(r.school?'<p class="cred-school100">'+E(r.school)+'</p>':'')+(verified?'<div class="verified100">'+icon('check')+' Запис чинний на момент перевірки</div>':'')+internalNote100()+'</article>';}
function credentialCode100(value){
 const raw=String(value||'').trim();
 if(/^[A-Za-z0-9_-]{43}$/.test(raw))return raw;
 try{const url=new URL(raw);if(((url.origin===location.origin&&url.pathname===location.pathname)||(url.origin==='https://osuo-app.onrender.com'&&['/','/index.html'].includes(url.pathname))||(url.origin==='https://klobmihajlo-art.github.io'&&['/osuo-fronted/','/osuo-fronted/index.html'].includes(url.pathname)))&&/^#credential=[A-Za-z0-9_-]{43}$/.test(url.hash))return url.hash.slice(12);}catch(_){}
 throw Error('Вставте код або посилання QR ОСУО');
}
function renderVerify100(){
 frame(header('Перевірка','Перевірте внутрішній документ або посвідчення ОСУО')+
 '<section class="panel"><h2>'+icon('file')+' Документ</h2>'+form('verify',field('id','Реєстраційний номер документа ОСУО'),'Перевірити документ')+'<div id="result" aria-live="polite"></div></section>'+
 '<section class="panel"><h2>'+icon('qr')+' Посвідчення</h2>'+btn('Сканувати QR посвідчення','credential-scan100')+'<p class="fineprint">У Telegram відкриється вбудований сканер. У браузері скористайтеся камерою телефона або вставте код чи посилання з посвідчення.</p>'+form('credential-check100','<label class="field">Код або посилання<input name="code" id="credential-check-input100" autocomplete="off" required maxlength="300"></label>','Перевірити посвідчення')+'<div id="credential-result100" aria-live="polite"></div></section>'+internalNote100());
}
let checkTicket101=0;
async function verifyCredential100(code){
 const out=$('credential-result100');if(!out)return;const attempt=String(++checkTicket101);out.dataset.check=attempt;out.textContent='Перевіряємо актуальний запис…';
 try{
  const r=await api('credential/check',{code:credentialCode100(code)},30000);
  if(!document.contains(out)||out.dataset.check!==attempt)return;
  out.innerHTML=r.valid?credentialCard100(r,true)+'<p class="fineprint">Перевірено за реєстром ОСУО. Це не підтвердження особи за державними реєстрами.</p>':'<div class="notice invalid100">'+icon('alert')+' Код недійсний, прострочений або посвідчення відкликано.</div>';
  if(r.valid&&r.expires){
   const left=Math.min(300,r.expires-(r.server_time||Math.floor(Date.now()/1000)));
   setTimeout(()=>{if(out.isConnected&&out.dataset.check===attempt)out.textContent='Термін перевірки минув. Попросіть новий QR.';},Math.max(0,left)*1000);
  }
 }catch(e){if(document.contains(out)&&out.dataset.check===attempt)out.textContent=e.message;}
}
// ОСУО 101. Owner-only data lives in the current screen, never in client storage.
let holderCleanup101=null;
function releaseHolder101(){
 if(holderCleanup101){holderCleanup101();holderCleanup101=null;}
}
function briefDate101(value){
 const m=String(value||'').match(/^(\d{4})-(\d\d)-(\d\d)$/);
 return m?m[3]+'.'+m[2]+'.'+m[1]:'Не вказано';
}
function initials101(name){
 return String(name||'').trim().split(/\s+/u).slice(0,2).map(s=>Array.from(s)[0]||'').join('').toUpperCase()||'О';
}
function time101(stamp){
 const d=new Date(typeof stamp==='number'?stamp*1000:stamp);
 return Number.isFinite(d.getTime())?d.toLocaleString('uk-UA',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}):'—';
}
function action101(id,label,ico,style=''){
 return '<button type="button" class="a101 '+style+'" id="'+id+'">'+(ico?icon(ico):'')+'<span>'+E(label)+'</span></button>';
}
function portraitView101(r){
 return r.photo?'<img alt="Фото профілю" src="data:image/jpeg;base64,'+E(r.photo)+'">':'<span>'+E(initials101(r.name))+'</span>';
}
function card101(r,masked){
 const role=r.role||'—';
 const membership=r.school?'<span class="org101">'+E(r.school)+'</span>':'';
 const reg=r.registration||'—';
 return '<div class="cred101"><header><div class="logo101">'+icon('school')+'</div><div><h1>Посвідчення</h1><small>Внутрішній реєстр ОСУО</small></div>'+
 '<button type="button" id="edit101" aria-label="Редагувати фото й дату народження">'+icon('edit')+'</button></header>'+
 '<div class="id101"><button type="button" id="photo101" class="portrait101" aria-label="Змінити фото">'+portraitView101(r)+(r.photo?'':'<small>Додати фото</small>')+'</button><div class="name101"><h2>'+E(r.name)+'</h2><span class="post101">'+E(role)+'</span>'+membership+'</div></div>'+
 '<dl class="info101"><div><dt>Дата народження</dt><dd>'+E(masked?'••.••.••••':briefDate101(r.birth_date))+'</dd></div>'+
 '<div><dt>Електронна пошта</dt><dd>'+E(masked?'••••••@••••':r.email||'Не вказано')+'</dd></div></dl>'+
 '<div class="number101"><div><small>Реєстраційний номер ОСУО</small><strong id="reg101">'+E(masked?'ОСУО-••••-••••':reg)+'</strong></div>'+
 (masked?'':'<button type="button" id="copy101" aria-label="Скопіювати реєстраційний номер">'+icon('copy101')+'</button>')+'</div>'+
 '<div class="key101" id="brief101"></div>'+
 '<div class="actions101">'+action101('show101','Показати QR','qr','solid101')+action101('hide101',masked?'Показати дані':'Сховати дані',masked?'eye101':'shield101','soft101')+'</div></div>';
}
function keyHeading101(key,historical=false){
 if(!key?.checked)return 'Ключ ще не перевірено';
 if(historical&&key.state==='active')return 'Ключ був активний під час перевірки';
 return ({active:'Активний ключ підтверджено',missing:'Активного ключа немає',unavailable:'Ключ не підтверджено'})[key.state]||'Статус невідомий';
}
async function preparePhoto101(file){
 if(!file||!file.size||file.size>15000000)throw Error('Виберіть фото до 15 МБ.');
 const raw=new Uint8Array(await file.slice(0,12).arrayBuffer());
 const type=raw[0]===255&&raw[1]===216&&raw[2]===255?'image/jpeg':
 [137,80,78,71,13,10,26,10].every((v,i)=>raw[i]===v)?'image/png':
 String.fromCharCode(...raw.slice(0,4))==='RIFF'&&String.fromCharCode(...raw.slice(8))==='WEBP'?'image/webp':'';
 if(!type)throw Error('Виберіть JPG, PNG або WebP. На iPhone можна експортувати фото як JPEG.');
 const url=URL.createObjectURL(new Blob([file],{type}));
 try{
  const img=new Image();img.src=url;
  try{await img.decode();}catch{throw Error('Не вдалося прочитати фото.');}
  const w=img.naturalWidth,h=img.naturalHeight;
  if(!w||!h||w*h>50000000)throw Error('Зменште роздільну здатність фото.');
  const scale=Math.min(w/480,h/640),cw=480*scale,ch=640*scale;
  const cv=document.createElement('canvas');cv.width=480;cv.height=640;
  const ctx=cv.getContext('2d');if(!ctx)throw Error('Не вдалося підготувати фото.');
  ctx.fillStyle='#fff';ctx.fillRect(0,0,480,640);ctx.imageSmoothingQuality='high';
  ctx.drawImage(img,(w-cw)/2,(h-ch)/2,cw,ch,0,0,480,640);
  return cv.toDataURL('image/jpeg',.9).split(',')[1];
 }finally{URL.revokeObjectURL(url);}
}
async function copy101(value){
 if(!value)return;
 try{await navigator.clipboard.writeText(value);tell('Скопійовано');}
 catch(_){const x=document.createElement('textarea');x.readOnly=true;x.value=value;document.body.append(x);x.select();
 let done=false;try{done=document.execCommand('copy');}catch(_){}x.remove();
 if(done)tell('Скопійовано');else window.prompt('Скопіюйте текст',value);}
}
async function renderCredential100(){
 const session=token;
 const r=await api('credential');
 if(page!=='credential'||token!==session)return;
 if(!r.registration)throw Error('Потрібне оновлення сервера ОСУО.');
 frame('<section class="wallet101" id="wallet101"></section>');
 const root=$('wallet101');
 let stopClock=null,masked=false,drift=0,closed=false,keyBusy=false;
 const active=()=>!closed&&root.isConnected&&page==='credential'&&token===session;
 function syncClock(x){if(x.server_time)drift=x.server_time-Math.floor(Date.now()/1000);}
 syncClock(r);
 const now=()=>Math.floor(Date.now()/1000)+drift;
 const clearClock=()=>{clearInterval(stopClock);stopClock=null;};
 holderCleanup101=()=>{clearClock();closed=true;};
 function showError(e){if(active()){const out=$('err101');if(out)out.textContent=e.message;else tell(e.message);}}
 const backButton=()=>action101('back101','До посвідчення','back101','return101');
 function content(html){clearClock();root.innerHTML=html+'<div id="err101" role="alert"></div>';}
 function main(){
  if(!active())return;
  content(card101(r,masked)+wallet110(r)+'<section id="details101" class="pane101" hidden></section>'+
   '<div class="foot101">'+action101('verify101','Перевірити інше посвідчення','search','return101')+'</div>');
  $('edit101').onclick=()=>edit(false);$('photo101').onclick=()=>edit(true);
  $('hide101').onclick=()=>{masked=!masked;main();$('hide101').focus({preventScroll:true});};
  if($('copy101'))$('copy101').onclick=()=>copy101(r.registration);
  $('show101').onclick=()=>qr(false);
  $('verify101').onclick=()=>navigate99('verify').catch(e=>tell(e.message));
  if(r.key)keyPanel(false);else $('brief101').hidden=true;
  if(r.card?.status!=='active')$('show101').disabled=true;
 }
 function keyPanel(open){
  if(!active()||!$('brief101'))return;
  clearClock();
  const k=r.key||{},s=r.signature,historical=Boolean(k.checked&&(now()-k.checked>=300||k.checked>now()+30)),good=k.state==='active'&&k.checked&&!historical;
  const when=k.checked?'Стан на '+time101(k.checked):'Перевірити в реєстрі МЦО';
  if(good)stopClock=setTimeout(()=>{if(active()&&$('brief101'))keyPanel(!$('details101').hidden);},Math.max(1,k.checked+301-now())*1000);
  $('brief101').innerHTML='<button type="button" aria-controls="details101" aria-expanded="'+open+'" id="key101"><span class="key-icon101 '+(good?'ok101':'')+'">'+icon(good?'check':'key101')+'</span><span><small>МЦО Е-Підпис</small><b>'+E(keyHeading101(k,historical))+'</b><small>'+E(when)+'</small></span>'+icon('arrow')+'</button>';
  const pane=$('details101');pane.hidden=!open;
  $('key101').onclick=()=>{keyPanel(!open);if(!open)pane.scrollIntoView({behavior:'auto',block:'nearest'});};
  if(!open){pane.replaceChildren();return;}
  pane.innerHTML='<h2>Мій ключ МЦО</h2><p>'+E(keyHeading101(k,historical))+'</p>'+
   (k.checked?'<small>Стан на '+E(time101(k.checked))+'</small>':'')+
   (k.fingerprint?'<p>Відбиток відкритого ключа · SHA-256</p><code>'+E(k.fingerprint)+'</code>':'')+
   '<p class="hint101">Перевірка показує реєстрацію активного ключа в МЦО. Наявність приватного ключа на цьому пристрої перевіряє застосунок МЦО.</p>'+
   action101('refresh101',keyBusy?'Перевіряємо…':'Перевірити мій ключ','refresh','solid101')+
   '<h3>Останній перевірений підпис</h3>'+
   (s?'<p>'+E(s.registration_number||'Без номера')+' · '+E(s.signature_valid===1?'Підтверджено':s.signature_valid===0?'Недійсний':'Стан невідомий')+'</p><small>Синхронізація ОСУО · '+E(time101(s.checked_at))+'</small>':'<p class="hint101">У ОСУО немає синхронізованого підпису для вашого профілю.</p>')+
   '<p class="hint101">Підпис документа міг бути створений попереднім ключем.</p>';
  $('refresh101').disabled=keyBusy;
  $('refresh101').onclick=async()=>{
   if(keyBusy)return;
   if(k.retry_at>now()){tell('Наступна перевірка через '+(k.retry_at-now())+' с.');return;}
   $('err101').textContent='';keyBusy=true;keyPanel(true);
   try{const result=await api('credential/key-status',{},35000);if(!active())return;syncClock(result);r.key=result.key;}
   catch(e){showError(e);}
   finally{keyBusy=false;if(active()&&$('brief101'))keyPanel(!$('details101').hidden);}
  };
 }
 function edit(focusPhoto){
  if(!active())return;
  content(backButton()+'<form class="pane101 edit101" id="form101"><h2>Дані посвідчення</h2>'+
   '<div class="edit-photo101"><div class="portrait101" id="preview101">'+portraitView101(r)+'</div><div>'+
   '<label class="a101 soft101 file101">Вибрати фото<input id="pick101" type="file" accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"></label>'+
   action101('remove101','Прибрати фото','','return101')+'</div></div>'+
   '<label class="field">Дата народження<input id="dob101" type="date" min="1900-01-01" value="'+E(r.birth_date||'')+'"></label>'+
   action101('clear101','Прибрати дату','','return101')+
   '<p class="hint101">Після зміни або видалення фото посвідчення треба видати повторно. Фото й дата необов’язкові. Вони зберігаються в профілі ОСУО й не передаються під час перевірки QR. Роль, заклад та підтверджена пошта беруться з облікового запису.</p>'+
   '<button class="a101 solid101" type="submit" id="save101">Зберегти зміни</button></form>');
  const form=$('form101'),input=$('pick101'),save=$('save101'),remove=$('remove101');
  let selected=null,drop=false,job=0;
  const valid=()=>active()&&form.isConnected;
  $('back101').onclick=main;
  remove.hidden=!r.photo;
  $('clear101').onclick=()=>{$('dob101').value='';};
  input.onchange=async()=>{
   const file=input.files[0];if(!file)return;
   const ticket=++job;save.disabled=true;$('err101').textContent='';
   try{
    const jpg=await preparePhoto101(file);
    if(!valid()||ticket!==job)return;
    selected=jpg;drop=false;remove.hidden=false;$('preview101').innerHTML=portraitView101({photo:selected});
   }catch(e){if(valid()&&ticket===job)showError(e);}
   finally{if(valid()&&ticket===job){input.value='';save.disabled=false;}}
  };
  remove.onclick=()=>{job++;save.disabled=false;selected=null;drop=true;remove.hidden=true;input.value='';$('preview101').innerHTML=portraitView101({name:r.name});};
  form.onsubmit=async e=>{
   e.preventDefault();if(save.disabled)return;save.disabled=true;
   const data={revision:r.revision,birth_date:$('dob101').value||null,remove_photo:drop,photo:selected};
   for(const item of form.elements)item.disabled=true;
   $('back101').disabled=true;
   try{const result=await api('credential/profile',data);if(!valid())return;Object.assign(r,result);syncClock(result);main();tell('Дані збережено');}
   catch(e){if(valid())showError(e);}
   finally{if(valid()){for(const item of form.elements)item.disabled=false;$('back101').disabled=false;}}
  };
  if(focusPhoto)input.click();
 }
 async function qr(confirmed){
  if(!active())return;
  if(!confirmed){
   content(backButton()+'<section class="pane101"><h2>Перевірка за QR</h2><p>Протягом 5 хвилин за посиланням можна перевірити ім’я, посаду й заклад. Інші дані залишаться у вашому кабінеті.</p>'+action101('issue101','Створити QR','qr','solid101')+'</section>');
   $('back101').onclick=main;$('issue101').onclick=()=>qr(true);return;
  }
  const issue=$('issue101');if(!issue||issue.disabled)return;issue.disabled=true;$('back101').disabled=true;
  try{
   const q=await api('credential/qr',{});
   if(!active()||!issue.isConnected)return;
   syncClock(q);
   content('<section class="pane101 sharing101"><h2>QR посвідчення</h2><img alt="QR перевірки ОСУО" src="data:image/png;base64,'+E(q.qr)+'"><p id="count101"></p>'+
    action101('link101','Скопіювати посилання','copy101','soft101')+action101('end101','Закрити доступ','lock','solid101')+
    '<p class="hint101">Якщо вийти з цього екрана, посилання діятиме до завершення відліку.</p></section>');
   $('link101').onclick=()=>copy101(q.url);
   $('end101').onclick=async()=>{const b=$('end101');b.disabled=true;try{await api('credential/revoke',{});if(active()&&b.isConnected){main();tell('Доступ за QR закрито');}}catch(e){showError(e);b.disabled=false;}};
   const tick=()=>{if(!active()||!$('count101'))return clearClock();const left=q.expires-now();
    if(left<=0){main();tell('Термін дії QR минув');return;}
    $('count101').textContent='Код діє ще '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0');};
   stopClock=setInterval(tick,1000);tick();
  }catch(e){if(active()&&issue.isConnected){showError(e);issue.disabled=false;$('back101').disabled=false;}}
 }
 main();
}


async function renderCustomModules100(){
 const rows=await api('custom-modules');
 frame(header('Власні модулі','Налаштовані форми та реєстри')+(user.role==='head'?btn('Створити модуль','custom-new100'):'')+
 '<div class="grid custom-grid100">'+rows.map(m=>'<article class="panel custom-module100"><div class="custom-symbol100">'+icon(m.ui?.icon||'grid')+'</div><h2>'+E(m.title)+'</h2><p>'+E(m.description)+'</p>'+(m.archived?'<span class="tag">В архіві</span>':'')+'<small>'+m.fields.length+' полів</small>'+btn('Відкрити записи','custom-open100:'+m.id,'secondary')+(user.role==='head'?(m.archived?'':btn('Налаштувати','custom-edit100:'+m.id,'secondary')+btn('Дії й маршрут','rule110:'+m.id,'secondary'))+btn(m.archived?'Відновити':'Архівувати','custom-archive100:'+m.id+':'+m.revision+':'+Number(!m.archived),'secondary'):'')+'</article>').join('')+'</div>'+(!rows.length?'<div class="empty">Власних модулів поки немає.</div>':''));
}
function customRoleChecks100(name,selected){return '<div class="role-checks100">'+roles100.map(r=>'<label><input type="checkbox" name="'+name+'" value="'+r+'" '+(selected.includes(r)?'checked':'')+'> '+E(roleLabel(r))+'</label>').join('')+'</div>';}
async function renderCustomEditor100(){
 if(user.role!=='head')throw Error('Доступ обмежено');
 const mid=page.startsWith('custom-edit100:')?page.split(':')[1]:null;
 const old=mid?(await api('custom-modules')).find(m=>m.id===mid):null;
 if(mid&&!old)throw Error('Модуль не знайдено');
 let next=1;
 frame(header(old?'Налаштування модуля':'Конструктор модулів')+'<form id="custom-editor100" class="panel"><label class="field">Назва<input name="title" maxlength="120" required value="'+E(old?.title||'')+'"></label><label class="field">Опис<textarea name="description" maxlength="600">'+E(old?.description||'')+'</textarea></label><h2>Поля форми</h2><p class="fineprint">Після першого запису структура полів фіксується, але назву, опис та доступ можна змінювати.</p><div id="custom-fields100"></div><button id="custom-add100" type="button" class="secondary">+ Додати поле</button><h2>Хто бачить модуль</h2>'+customRoleChecks100('view',old?.view_roles||[])+'<h2>Хто створює записи</h2>'+customRoleChecks100('create',old?.create_roles||[])+'<p class="fineprint">Голова бачить усі записи. Інші користувачі бачать лише власні записи, директор — лише в межах свого поточного закладу. Не збирайте паролі або чутливі персональні дані.</p><button type="submit" class="primary full">Зберегти модуль</button></form>'+btn('До модулів','customModules','secondary'));
 const list=$('custom-fields100'),editor=$('custom-editor100');
 function add(f){
  if(list.children.length>=20)return tell('Максимум 20 полів');
  const keys=new Set([...list.children].map(x=>x.dataset.key));let key=f?.key; if(!key){let i=1;while(keys.has('f'+i))i++;key='f'+i;}
  const div=document.createElement('section');div.className='custom-field100';div.dataset.key=key;
  div.innerHTML='<label class="field">Назва поля<input data-c="label" maxlength="100" required value="'+E(f?.label||'')+'"></label><label class="field">Тип<select data-c="type">'+Object.entries(fieldTypes100).map(([k,v])=>'<option value="'+k+'" '+(k===f?.type?'selected':'')+'>'+E(v)+'</option>').join('')+'</select></label><label class="field" data-options100>Варіанти (по одному на рядок)<textarea data-c="options" rows="3" maxlength="3000">'+E((f?.options||[]).join('\n'))+'</textarea></label><label><input data-c="required" type="checkbox" '+(f?.required!==false?'checked':'')+'> Обов’язкове поле</label><button type="button" class="secondary">Видалити поле</button>';
  const type=div.querySelector('[data-c="type"]'),opts=div.querySelector('[data-options100]');
  const update=()=>{opts.hidden=type.value!=='select';};type.onchange=update;update();div.querySelector('button').onclick=()=>div.remove();list.append(div);
 }
 (old?.fields||[null]).forEach(add);$('custom-add100').onclick=()=>add();
 editor.onsubmit=async e=>{e.preventDefault();const b=editor.querySelector('[type=submit]');b.disabled=true;
  try{
   const d=new FormData(editor),fields=[...list.children].map(el=>{const get=k=>el.querySelector('[data-c="'+k+'"]');return {key:el.dataset.key,label:get('label').value,type:get('type').value,required:get('required').checked,options:get('type').value==='select'?get('options').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean):[]};});
   if(!fields.length)throw Error('Додайте хоча б одне поле');
   const views=d.getAll('view'),creates=d.getAll('create');if(creates.some(x=>!views.includes(x)))throw Error('Спочатку надайте цим ролям право перегляду');
   await api('custom-modules/save/'+(mid||'new'),{title:d.get('title'),description:d.get('description'),fields,view_roles:views,create_roles:creates,revision:old?.revision||0});
   tell('Модуль збережено');page='customModules';await render();
  }catch(err){tell(err.message);}finally{b.disabled=false;}
 };
}
function customInput100(f){const name=E(f.key),req=f.required?' required':'',label=E(f.label);let input;
 if(f.type==='textarea')input='<textarea name="'+name+'" maxlength="2000" rows="4"'+req+'></textarea>';
 else if(f.type==='select')input='<select name="'+name+'"'+req+'><option value="">Виберіть</option>'+f.options.map(x=>'<option value="'+E(x)+'">'+E(x)+'</option>').join('')+'</select>';
 else input='<input name="'+name+'" type="'+(f.type==='date'?'date':f.type==='number'?'number':'text')+'" '+(f.type==='number'?'step="any" min="-1000000000000" max="1000000000000"':'maxlength="200"')+req+'>';
 return '<label class="field">'+label+input+'</label>';
}
async function renderCustomRecords100(){
 const mid=page.split(':')[1],r=await api('custom-modules/'+mid+'/records?offset='+customOffset100);customData100=r;const ui=r.module.ui||{};
 frame(header(r.module.title,r.module.description)+(ui.extra?btn(ui.extra,ui.action,'secondary'):'')+btn('До модулів','customModules','secondary')+
 (r.can_create?'<details class="panel"><summary>+ Новий запис</summary>'+form('custom-record100',r.module.fields.map(customInput100).join(''),ui.button||'Зберегти запис')+'</details>':'')+
 '<h2>Записи</h2>'+r.records.map(rec=>'<div class="panel">'+r.module.fields.map(f=>kv(f.label,rec.values[f.key])).join('')+kv('Створено (UTC)',rec.created_at)+(rec.school_id&&user.role==='head'?kv('Заклад',rec.school_id):'')+(rec.archived?'<span class="tag">Архівний запис</span>':'')+(user.role==='head'?btn(rec.archived?'Відновити запис':'Архівувати запис','custom-recordarchive100:'+rec.id+':'+Number(!rec.archived),'secondary'):'')+'</div>').join('')+
 (!r.records.length?'<div class="empty">Записів немає</div>':'')+(customOffset100>0?btn('← Попередня','custom-prev100','secondary'):'')+(r.more?btn('Наступна →','custom-next100','secondary'):''));
}
async function render100(){
 if(page==='credential'){if(!credentialAllowed100())throw Error('Посвідчення недоступне');await renderCredential100();return true;}
 if(page==='customModules'){await renderCustomModules100();return true;}
 if(page==='custom-new100'||page.startsWith('custom-edit100:')){await renderCustomEditor100();return true;}
 if(page.startsWith('custom-open100:')){await renderCustomRecords100();return true;}
 return false;
}
async function click100(k){
 if(k==='credential-scan100'){
  const tg=window.Telegram?.WebApp;
  if(!tg?.initData||typeof tg.showScanQrPopup!=='function'||(typeof tg.isVersionAtLeast==='function'&&!tg.isVersionAtLeast('6.4'))){tell('Відкрийте сканер камери телефона або вставте посилання вручну.');return true;}
  try{tg.showScanQrPopup({text:'Наведіть камеру на QR внутрішнього посвідчення ОСУО'},raw=>{try{const code=credentialCode100(raw);if(page==='verify')void verifyCredential100(code);return true;}catch(_){tell('Це не QR посвідчення ОСУО');return false;}});}catch(_){tell('Не вдалося відкрити сканер. Скористайтеся камерою телефона або вставте код.');}
  return true;
 }
 if(k.startsWith('custom-open100:'))customOffset100=0;
 if(k.startsWith('custom-archive100:')){const [,mid,rev,archive]=k.split(':');if(!confirm(archive==='1'?'Архівувати модуль без видалення записів?':'Відновити модуль?'))return true;await api('custom-modules/'+mid+'/archive',{archived:archive==='1',revision:Number(rev)});await render();return true;}
 if(k.startsWith('custom-recordarchive100:')){const [,rid,arch]=k.split(':');if(!confirm(arch==='1'?'Архівувати запис?':'Відновити запис?'))return true;await api('custom-modules/'+customData100.module.id+'/records/'+rid+'/archive',{archived:arch==='1',revision:customData100.module.revision});await render();return true;}
 if(k==='custom-next100'||k==='custom-prev100'){customOffset100=Math.max(0,customOffset100+(k==='custom-next100'?50:-50));await render();return true;}
 return false;
}
async function submit100(kind,d){
 if(kind==='credential-check100'){await verifyCredential100(d.code);return true;}
 if(kind==='custom-record100'){const m=customData100.module;await api('custom-modules/'+m.id+'/records',{values:d,revision:m.revision});customOffset100=0;tell('Запис створено');await render();return true;}
 return false;
}



// ОСУО 110
const hubNames={routes:['Погодження','check'],mail:['Пошта','mail'],passport:['Паспорт закладу','school'],alerts:['Сповіщення','bell'],analytics:['Звіти й контроль','chart110'],registry:['Реєстр посвідчень','user'],security:['Безпека','shield101'],console:['Керування ОСУО','sliders110']};
paths.chart110='<path d="M3 3v18h18M8 16v-4m5 4V6m5 10V9"/>';
paths.sliders110='<path d="M3 7h5m4 0h9M3 17h10m4 0h4"/><circle cx="10" cy="7" r="2"/><circle cx="15" cy="17" r="2"/>';
Object.assign(modules,hubNames);Object.keys(hubNames).forEach(k=>active.add(k));
let hub110=null,locked110=false;
const boss110=()=>user?.role==='head',director110=()=>user?.role==='director';
const on110=k=>!hub110?.config.off.includes(k);
const name110=k=>modules[k]?.[0]||k;
const allowed110=()=> (hub110?.config.order||Object.keys(hubNames)).filter(k=>Object.hasOwn(hubNames,k)&&on110(k)&&(
 ['security','alerts'].includes(k)||boss110()||k==='routes'&&user?.role!=='applicant'||k==='passport'&&(director110()||allowed('schools.view'))||director110()&&['mail','analytics'].includes(k)));
const dateTime110=d=>d?new Date(typeof d==='number'?d*1000:d).toLocaleString('uk-UA',{dateStyle:'short',timeStyle:'short'}):'—';
const hapi=(p,b)=>api('hub/'+p,b);
const badge110=k=>{const n=k==='alerts'?hub110?.unread:k==='mail'?hub110?.letters:0;return n?`<span class="count110">${n}</span>`:''};
const option110=(v,l,cur)=>`<option value="${E(v)}" ${String(v)===String(cur)?'selected':''}>${E(l)}</option>`;
const select110=(k,label,opts,cur)=>`<label class="field">${E(label)}<select name="${E(k)}">${opts.map(([v,l])=>option110(v,l,cur)).join('')}</select></label>`;
const input110=(k,l,v='',type='text',more='')=>`<label class="field">${E(l)}<input name="${E(k)}" type="${type}" value="${E(v)}" ${more}></label>`;
const check110=(k,l,checked=false)=>`<label class="switch110"><input name="${E(k)}" type="checkbox" ${checked?'checked':''}>${E(l)}</label>`;
const empty110=l=>`<p class="empty">${E(l)}</p>`;
const panel110=(t,b)=>`<section class="panel block110"><h2>${E(t)}</h2>${b}</section>`;
const nav110=(k,t,i,detail='')=>`<button type="button" class="jump110" data-go="${E(k)}"><i>${icon(i)}</i><span>${E(t)}${detail?`<small>${E(detail)}</small>`:''}</span>${badge110(k)}${icon('arrow')}</button>`;
const noCustom110=k=>k==='customModules'?on110('custom'):on110(k);
const cardLabels110={active:'Чинне',pending:'Очікує видачі',suspended:'Призупинено',expired:'Строк дії минув',revoked:'Відкликано'};
const status110=c=>`<span class="pill110 ${c?.status==='active'?'green110':''}">${E(cardLabels110[c?.status]||'Очікує видачі')}</span>`;
function wallet110(r){
 const c=r.card||{};
 return `<section class="cardstatus110">${status110(c)} ${c.until?'до '+E(briefDate101(c.until)):''}
 ${c.submitted?'<p>Фото очікує погодження голови.</p>':r.photo&&!c.photo_approved&&c.status!=='revoked'?'<p>Щоб погодити фото, дозволь голові переглянути його.</p>'+btn('Подати фото на погодження','submitPhoto110','secondary'):''}
 ${on110('registry')?btn('Історія перевірок','card110:'+user.telegram_id,'secondary'):''}</section>`;
}
function loginPin110(){
 frame(header('Введіть PIN','Захист сеансу ОСУО')+form('unlock110',pinField110('pin','6 цифр'),'Увійти')+btn('Повторний вхід','reset110','secondary'));
}
const pinField110=(name,label)=>input110(name,label,'','password','required pattern="[0-9]{6}" minlength="6" maxlength="6" inputmode="numeric" autocomplete="off"');
function reset110(){hub110=null;docs=[];schools=[];locked110=false;mode='work';delete document.documentElement.dataset.color110;}
async function dash110(){
 const expected=page;
 try{hub110=await hapi('home')}catch(e){tell('Новий кабінет недоступний. '+e.message);return false}
 if(expected!==page)return true;
 grants=hub110.grants;const c=hub110.config;document.documentElement.dataset.color110=c.theme;
 const services=page==='services';
 const tools=allowed110(),office=boss110()?(services?[...new Set([...work,...admin])]:mode==='work'?work:admin):director110()?schoolPages:user.role==='applicant'?applicantPages:deputyPages();
 const tab=boss110()&&!services?`<div class="switcher110">${btn('Робота','work',mode==='work'?'primary':'secondary')}${btn('Керування','admin',mode==='admin'?'primary':'secondary')}</div>`:'';

 const pins=hub110.pins.map(m=>nav110('custom-open100:'+m.id,m.title,m.icon)).join('');
 const quick=c.order.map(k=>k==='custom'?pins:tools.includes(k)?nav110(k,name110(k),modules[k][1]):'').join('');
 const banner=c.end>hub110.time?`<div class="notice">${c.start<=hub110.time?'Зміни призупинено до '+dateTime110(c.end):'Технічні роботи з '+dateTime110(c.start)+' до '+dateTime110(c.end)}. ${E(c.message)}</div>`:'';
 const hero=`<section class="welcome110"><div><small>${E(roleLabel(user.role))}</small><h1>${E(user.name)}</h1><div>${E(hub110.school?.name||'Онлайн-система управління освітою')}</div></div>
 ${tools.includes('alerts')?`<button class="bell110" data-go="alerts" aria-label="Сповіщення">${icon('bell')}${badge110('alerts')}</button>`:''}
 <div class="actions110">${credentialAllowed100()?btn('Посвідчення','credential'):''}${boss110()?btn('Пошук','search','secondary'):director110()&&on110('applications')?btn('Подати заяву','applications','secondary'):''}</div></section>`;
 const rank=k=>c.order.includes(k)?c.order.indexOf(k):100;
 const items=[...office].filter(noCustom110).filter(k=>k!=='credential'||services).sort((a,b)=>rank(a)-rank(b));
 frame(banner+(services?header('Усі сервіси','Доступні для вашої ролі')+input110('find110','Пошук сервісу','','search','id="find110" placeholder="Назва розділу"'):hero)+tab+
 `<section id="menu110"><div class="quick110">${quick}</div><h2 class="sect110">${boss110()&&mode==='admin'&&!services?'Адміністрування':'Розділи'}</h2><div class="grid">${items.map(tile).join('')}</div></section>`);
 if($('find110'))$('find110').oninput=e=>document.querySelectorAll('#menu110 button').forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(e.target.value.trim().toLowerCase()));
 return true
}
async function registry110(){
 const items=await hapi('registry');
 frame(header('Реєстр посвідчень','Видача, погодження фото та контроль строків')+input110('filter','Знайти за ім’ям, школою або номером','','search','id="people110"')+
 `<div id="peopleList110">${items.map(p=>panel110(p.name,status110(p)+' '+E(p.submitted?'Фото на погодженні':'')+kv('Посада',roleLabel(p.role))+kv('Заклад',p.school||'ОСУО')+kv('Номер',p.registration||'Ще не призначений')+btn('Відкрити','card110:'+p.uid,'secondary'))).join('')}</div>`);
 $('people110').oninput=e=>document.querySelectorAll('#peopleList110 section').forEach(s=>s.hidden=!s.textContent.toLowerCase().includes(e.target.value.trim().toLowerCase()))
}
async function cardDetail110(uid){
 const c=await hapi('card/'+uid);
 const near=new Date();near.setFullYear(near.getFullYear()+1);
 const expire=near.toISOString().slice(0,10);
 const act=(a,t)=>btn(t,'issue110:'+uid+':'+c.version+':'+a,'secondary');
 const actions=c.status==='revoked'?act('renew','Перевипустити з новим номером'):
 form('issue110:'+uid+':'+c.version,input110('until','Чинне до',c.until>expire?c.until:expire,'date','required'),c.photo?'Погодити фото й видати':c.status==='active'?'Змінити строк':'Видати посвідчення')+
 `<div class="actions110">${c.submitted?act('reject','Відхилити фото'):''}${c.status==='active'?act('suspend','Призупинити'):''}${act('revoke','Відкликати')}</div>`;
 frame(header(c.name,c.role)+panel110(c.registration||'Очікує номера',status110(c)+kv('Заклад',c.school||'ОСУО')+kv('Чинне до',c.until)+
 (c.photo?`<img class="portrait110" src="data:image/jpeg;base64,${c.photo}" alt="Фото для погодження">`:c.photo_approved?'Фото погоджено':''))+(boss110()?actions:'')+
 panel110('Успішні перевірки QR',c.history.map(t=>kv('Перевірено',dateTime110(t))).join('')||'Перевірок ще немає')+btn('Назад',boss110()?'registry':'credential','secondary'))
}
async function alerts110(){
 const r=await hapi('alerts');
 frame(header('Сповіщення','У Telegram надходять короткі повідомлення без вмісту документів.')+
 form('prefs110',check110('telegram','Сповіщати через Telegram',r.telegram),'Зберегти')+btn('Позначити всі прочитаними','read110:all','secondary')+
 (r.items.map(n=>`<div class="${n.state==='new'?'unread110':'seen110'}">${nav110('read110:'+n.id+':'+n.page,n.title,'bell',dateTime110(n.created))}</div>`).join('')||empty110('Нових повідомлень немає')))
}
async function security110(){
 const [r,safe]=await Promise.all([hapi('security'),api('mobile/security')]);
 frame(header('Центр безпеки','ОСУО Mobile · сеанс на одну годину')+securePanel111(safe)+
 panel110('Активні сеанси',r.sessions.map(x=>kv(x.device+(x.current?' · цей пристрій':x.locked?' · очікує PIN':''),'до '+dateTime110(x.expires))).join('')+btn('Завершити інші сеанси','end110','secondary'))+
 form('pin110','<h2>PIN під час входу</h2><p>Запам’ятайте код. Відновлення можливе тільки через адміністратора бази даних.</p>'+(r.pin?pinField110('current','Поточний PIN'):'')+pinField110('new','Новий PIN із 6 цифр')+pinField110('repeat','Повторіть код'),r.pin?'Змінити PIN':'Увімкнути PIN')+
 (r.pin?form('unpin110',pinField110('current','Поточний PIN'),'Вимкнути PIN'):'')+
 panel110('Історія входів',r.history.map(x=>kv(x.device+(x.locked?' · PIN не введено':''),dateTime110(x.at))).join('')||'Входів ще немає'))
}
function pages110(prefix,off,more){
 return `<div class="actions110">${off?btn('Назад',prefix+Math.max(0,off-30),'secondary'):''}${more?btn('Далі',prefix+(off+30),'secondary'):''}</div>`
}
async function mail110(box='in',off=0){
 const r=await hapi('mail?box='+box+'&offset='+off);
 frame(header('Пошта','Внутрішнє листування між школами й головою')+btn('Написати лист','compose110')+`<div class="switcher110">${[['in','Вхідні'],['out','Надіслані'],['draft','Чернетки']].map(([k,t])=>btn(t,'mail:'+k,k===box?'primary':'secondary')).join('')}</div>`+
 (r.items.map(m=>`<div class="${m.unread?'unread110':''}">${nav110(box==='draft'?'compose110:'+m.id:'letter110:'+box+':'+m.id,m.title||'Без теми','mail',m.by+' · '+dateTime110(m.at))}</div>`).join('')||empty110('Папка порожня'))+pages110('mail:'+box+':',off,r.more))
}
async function compose110(id){
 const r=await hapi('compose'),m=id?await hapi('mail/draft/'+id,{}):{};
 const recipients=[['','Виберіть одержувача'],...(boss110()?[['all','Усі школи з активним директором']]:[]),...r.recipients.map(p=>[p.uid,(p.school?p.school+' · ':'')+p.name])];
 frame(header(id?'Чернетка':'Новий лист')+form('letter110:'+ (id||'')+':'+(m.revision||0),
 select110('to','Кому',recipients,m.to||(director110()?r.recipients[0]?.uid:''))+input110('title','Тема',m.title,'text','maxlength="150"')+
 `<label class="field">Текст листа<textarea name="text" rows="6" maxlength="8000">${E(m.text)}</textarea></label>`+
 select110('attachment','Документ школи',[])+`<p class="fineprint">Права доступу до файла в Google Drive залишаються без змін. Для розсилки всім школам вкладення недоступні.</p><button type="submit" class="secondary full" value="draft">Зберегти чернетку</button>`,'Надіслати')+btn('До пошти','mail','secondary'));
 const f=document.querySelector('form[data-form^="letter110"]');
 const update=()=>{let sid=director110()?hub110?.school?.id:r.recipients.find(p=>p.uid===f.elements.to.value)?.school_id;
 f.elements.attachment.innerHTML=option110('','Без вкладення','')+r.docs.filter(d=>d.school_id===sid).map(d=>option110(d.id,d.title,m.attachment)).join('')};
 update();f.elements.to.onchange=update
}
async function letter110(box,id){
 const m=await hapi('mail/'+box+'/'+id,{});
 frame(header(m.title,dateTime110(m.created))+panel110(m.sender,kv('Кому',m.dest)+`<p class="text110">${E(m.text)}</p>`+
 (m.attachment&&/^https:\/\/(docs|drive)\.google\.com\//.test(m.attachment.url)?`<a href="${E(m.attachment.url)}" target="_blank" rel="noopener noreferrer">${E(m.attachment.title)} ↗</a>`:'')+
 (m.route?btn('Завантажити PDF-копію','copy110:'+m.route):''))+
 (box==='out'?panel110('Підтвердження прочитання',m.receipts.map(r=>kv(r.name,r.read?dateTime110(r.read):'Не прочитано')).join('')):'')+btn('До пошти','mail:'+box,'secondary'))
}


async function schoolImage110(file,remove){
 if(remove)return '';
 if(!file?.size)return null;
 if(file.size>15000000)throw Error('До 15 МБ');
 const url=URL.createObjectURL(file);
 try{
  const img=new Image();img.src=url;await img.decode();
  const c=document.createElement('canvas'),k=Math.min(1,1100/Math.max(img.width,img.height));
  c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
  const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height);
  return c.toDataURL('image/jpeg',.84).split(',')[1]
 }finally{URL.revokeObjectURL(url)}
}
async function passport110(sid){
 if(!sid){
  const choices=await hapi('schools');
  if(choices.length!==1){frame(header('Паспорти закладів')+(choices.map(s=>nav110('passport:'+s.id,s.name,'school',s.id)).join('')||empty110('Немає зареєстрованих шкіл')));return}
  sid=choices[0].id
 }
 const r=await hapi('school/'+encodeURIComponent(sid)),s=r.school,x=r.profile;
 const pic=(k,alt)=>x[k]?`<img class="${k}110" src="data:image/jpeg;base64,${x[k]}" alt="${alt}">`:'';
 const edit=`<details class="block110"><summary>Редагувати паспорт</summary>${form('school110:'+sid+':'+(x.rev||0),
 input110('pupils','Кількість учнів',x.pupils,'number','required min="0"')+input110('staff','Кількість працівників',x.staff,'number','required min="0"')+`<label class="field">Адміністрація<textarea name="team" maxlength="1500">${E(x.team)}</textarea></label>`+
 ['photo','logo'].map(k=>input110(k,k==='photo'?'Фото школи':'Логотип','','file','accept="image/jpeg,image/png,image/webp"')+(x[k]?check110('remove_'+k,'Видалити це зображення'):'')).join('')+
 (boss110()?check110('published','Відкрити назву, реєстраційний номер і статус за публічним QR',!!r.url):''),'Зберегти паспорт')}</details>`;
 frame(header('Паспорт закладу',s.id)+panel110(s.short_name,pic('photo','Фото закладу')+pic('logo','Логотип')+'<h2>'+E(s.name)+'</h2>'+kv('Статус',s.status)+kv('Директор',r.director)+kv('Адміністрація',x.team)+kv('Учнів',String(x.pupils??'—'))+kv('Працівників',String(x.staff??'—')))+
 (r.edit?edit:'')+panel110('Ліцензії',r.licenses.map(l=>kv(l.id,l.label+(l.expires_on?' · '+l.expires_on:''))).join('')||'Немає доступних ліцензій')+
 panel110('Перевірки',r.checks.map(t=>kv(t.title,({planned:'Заплановано',in_progress:'Виконується',completed:'Завершено',cancelled:'Скасовано',postponed:'Перенесено'})[t.state]||t.state)).join('')||'Немає записів')+
 panel110('Останні документи',r.docs.map(t=>boss110()?nav110('doc:'+t.id,t.title,'file',t.number):kv(t.number,t.title)).join('')||'Немає документів')+
 (r.url?panel110('Публічна сторінка ОСУО',`<img class="qr110" alt="QR сторінки закладу" src="data:image/png;base64,${r.qr}"><a href="${E(r.url)}" target="_blank" rel="noopener noreferrer">Відкрити сторінку ↗</a>`):'')+btn('До закладів','passport','secondary'))
}
async function publicSchool110(code){
 const s=await api('public/school/'+code);
 frame(header('Заклад освіти','Публічна сторінка внутрішнього реєстру ОСУО')+panel110(s.name,kv('Коротка назва',s.short_name)+kv('Номер ОСУО',s.id)+kv('Статус',s.status))+internalNote100())
}
let report110;
async function analytics110(period){
 period=period||new Date().toISOString().slice(0,7);
 const r=await hapi('analytics?period='+encodeURIComponent(period));report110=r;
 const bins={},annual=period.length===4,N=annual?12:new Date(Number(period.slice(0,4)),Number(period.slice(-2)),0).getDate();
 for(let i=1;i<=N;i++)bins[period+'-'+String(i).padStart(2,'0')]=0;
 for(const d of r.docs)bins[d.bucket]+=Number(d.n);
 const top=Math.max(1,...Object.values(bins)),total=Object.values(bins).reduce((a,b)=>a+b,0);
 const graph=`<div class="graph110">${Object.entries(bins).map(([k,n])=>`<div title="${k} · ${n}"><small>${n||''}</small><i style="height:${Math.max(2,115*n/top)}px"></i><small>${k.slice(-2)}</small></div>`).join('')}</div>`;
 const orders=r.docs.filter(d=>d.kind==='order').reduce((a,b)=>a+Number(b.n),0);
 frame(header('Звіти й контроль',r.school?.name||'Усі заклади')+
 form('report110',select110('kind','Період',[['month','Місяць'],['year','Рік']],annual?'year':'month')+input110('period','Місяць і рік',annual?period+'-01':period,'month','required'),'Показати')+
 panel110('Документи · '+period,kv('Створено',String(total))+kv('З них наказів',String(orders))+(r.active==null?'':kv('Користувачів, які увійшли',String(r.active)))+graph+'<p class="fineprint">За датою створення в UTC. Історія входів за останні 90 днів від моменту оновлення.</p>')+
 panel110('Контроль виконання',kv('Прострочено',String(r.tasks.filter(t=>t.late).length))+r.tasks.map(t=>kv(t.title+(t.document_id?' · '+t.document_id:''),t.label+(t.late?' · Прострочено':'')+(t.due_on?' · '+t.due_on:''))).join('')+btn('Доручення','tasks','secondary')+btn('Вхідні накази','incoming','secondary'))+
 btn('Завантажити CSV','csv110')+btn('Друк / PDF','print110','secondary'))
}
function save110(data,type,file){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=file;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function csv110(){
 const r=report110;
 const rows=[['Період','Тип','Кількість'],...r.docs.map(d=>[d.bucket,d.kind,d.n]),['Активні користувачі',r.active??'—'],[],['Назва','ID','Статус','Строк','Прострочено'],...r.tasks.map(t=>[t.title,t.id,t.label,t.due_on,t.late?'Так':'Ні'])];
 save110('\ufeff'+rows.map(row=>row.map(v=>'"'+(/^\s*[=+\-@]/.test(String(v))?"'":'')+String(v??'').replaceAll('"','""')+'"').join(';')).join('\r\n'),'text/csv;charset=utf-8','OSUO-'+r.period+'.csv')
}
function local110(ts){
 if(!ts)return '';
 const d=new Date(ts*1000);return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16)
}
async function console110(){
 const r=await hapi('console'),c=r.config;
 const line=k=>`<div data-row110="${k}">${['console','security'].includes(k)?'<b>'+E(name110(k))+'</b>':check110('on_'+k,name110(k==='custom'?'customModules':k),!c.off.includes(k))}<button type="button" data-move="-1" aria-label="Вище">↑</button><button type="button" data-move="1" aria-label="Нижче">↓</button></div>`;
 frame(header('Керування ОСУО','Налаштування для всіх закладів')+
 form('config110:'+c.rev,select110('theme','Кольори',[['sky','Небо'],['mint','М’ята'],['lilac','Бузок']],c.theme)+'<h2>Доступ і порядок</h2><div id="order110">'+c.order.map(line).join('')+'</div><h2>Технічні роботи</h2><p>Блокуються робочі зміни. Перегляд і керування залишаються доступними. Час вашого пристрою.</p>'+
 input110('start','Початок',local110(c.start),'datetime-local')+input110('end','Завершення',local110(c.end),'datetime-local')+input110('message','Повідомлення',c.message)+check110('clear','Скасувати розклад'),'Застосувати')+
 panel110('Стан сервера',kv('База даних',r.db)+kv('Фонове завдання',dateTime110(r.worker))+kv('У черзі Telegram',String(r.queue))+['telegram','mco','google'].map(k=>kv(k.toUpperCase(),r[k]?'Є налаштування':'Немає налаштувань')).join('')+'<p class="fineprint">Наявність параметрів не гарантує з’єднання.</p>')+
 panel110('Останні помилки інтеграцій',r.errors.map(e=>kv(e.service+' · HTTP '+e.status,dateTime110(e.created))).join('')||'Помилок не зафіксовано'));
 $('order110').onclick=e=>{const b=e.target.closest('[data-move]');if(!b)return;const row=b.parentNode;if(b.dataset.move==='-1')row.previousElementSibling?.before(row);else row.nextElementSibling?.after(row)}
}
let mapping110=[];
async function rule110(mid){
 const r=await hapi('rule/'+mid),x=r.rule||{};
 frame(header('Конструктор маршруту','Автоматизація для нових записів директорів. Кожен підпис підтверджує його власник у МЦО.')+
 form('rule110:'+mid+':'+(x.rev||0),(mid!=='applications'?select110('icon','Піктограма',['file','check','grid','school','user','bell','mail','edit','alert'].map((v,i)=>[v,['Документ','Відмітка','Сітка','Школа','Людина','Дзвінок','Пошта','Олівець','Увага'][i]]),x.icon)+
 check110('home','Показувати на головній',x.home??true)+input110('button','Назва кнопки подання',x.button||'Подати заяву','text','required maxlength="42"')+input110('extra','Додаткова кнопка (необов’язково)',x.extra,'text','maxlength="42"')+select110('action','Дія кнопки',['routes','passport','mail','credential','alerts'].map(k=>[k,name110(k)]),x.action):'')+
 check110('active','Створювати маршрут погодження',x.active)+select110('review','Попереднє погодження',[['','Одразу голові'],...r.people.map(p=>[p.uid,p.name+' · '+roleLabel(p.role)])],x.review)+
 select110('template','PDF-шаблон',[['','Виберіть шаблон'],...r.templates.map(t=>[t.id,t.title])],x.template)+'<section id="map110"></section>'+
 select110('sign','Хто підписує',[['head','Голова ОСУО'],['director','Директор закладу'],['both','Голова і директор']],x.sign)+'<p>Для двох підписів виберіть у шаблоні поля QR №1 для голови та №2 для директора. Погоджувачу потрібен доступ до модуля. Він бачитиме дані заяв за цим маршрутом.</p>','Зберегти правило')+
 btn('До погоджень','routes','secondary'));
 const sel=document.querySelector('select[name=template]');
 const update=()=>{mapping110=r.templates.find(t=>t.id===sel.value)?.fields||[];$('map110').innerHTML=mapping110.map((k,i)=>select110('map'+i,'Поле PDF «'+k+'»',[['','Оберіть значення'],...Object.entries(r.sources)],x.mapping?.[k])).join('')};
 sel.onchange=update;update()
}
const phase110={review:'Попереднє погодження',head:'Рішення голови',building:'Формування PDF',failed:'Повторіть створення PDF',draft:'PDF готовий до перегляду',signing:'Підписання в МЦО',done:'Копію доставлено',rejected:'Відхилено'};
async function routes110(off=0){
 const r=await hapi('routes?offset='+off);
 const row=x=>{
  const can=x.can_review||boss110()&&['head','failed','building'].includes(x.state);
  const work=boss110()&&x.doc&&x.state!=='done';
  return panel110(x.title,`<span class="pill110 ${x.state==='done'?'green110':''}">${E(phase110[x.state])}</span>`+kv('Заява',x.number)+kv('Від',x.author+' · '+x.school)+kv('Підписи',({both:'Голова та директор',head:'Голова',director:'Директор'})[x.sign])+
  `<details><summary>Зміст заяви та поля PDF</summary>${x.values.map(([k,v])=>kv(k,v)).join('')}<h3>Дані для PDF</h3>${Object.entries(x.pdf).map(([k,v])=>kv(k,v)).join('')}</details>`+
  (x.note?kv('Рішення',x.note):'')+(can?btn(x.can_review?'Погодити й передати голові':'Затвердити й сформувати PDF','process110:'+x.id+':approve')+btn('Відхилити','reject110:'+x.id,'secondary'):boss110()&&x.state==='review'?btn('Відхилити','reject110:'+x.id,'secondary'):'')+
  (work?btn('Перегляд, штамп і підписи','doc:'+x.doc)+(x.state==='signing'?btn('Перевірити підписи','process110:'+x.id+':sync','secondary'):''):'')+
  (x.state==='done'&&(boss110()||director110())?btn('Завантажити PDF-копію','copy110:'+x.id):''))
 };
 frame(header('Погодження','Від реєстрації до отримання копії')+ (boss110()?btn('Правило для заяв','rule110:applications','secondary')+btn('Власні модулі','customModules','secondary'):director110()?btn('Подати заяву','applications'):'')+
 (r.items.map(row).join('')||empty110('Заяв за налаштованими маршрутами ще немає'))+pages110('routes:',off,r.more))
}
function linked110(x,g,missing){
 if(!x?.route)return '';
 return panel110('Маршрут · '+x.number,kv('Стан',phase110[x.state])+kv('ID підписантів за порядком',x.signers.join(' → '))+
 (missing&&g.prepared&&['draft','signing'].includes(x.state)?form('send110:'+x.route,check110('confirmed','Переглянув PDF і надав усім підписантам доступ у Google Drive'),'Передати відсутні запити до МЦО'):'')+
 btn('До погоджень','routes','secondary'))
}


async function render110(){
 const [k,a,b]=page.split(':');
 switch(k){
  case 'home':case 'services':return dash110();
  case 'registry':await registry110();break;
  case 'card110':await cardDetail110(a);break;
  case 'security':await security110();break;
  case 'alerts':await alerts110();break;
  case 'mail':await mail110(a,Number(b||0));break;
  case 'compose110':await compose110(a);break;
  case 'letter110':await letter110(a,b);break;
  case 'passport':await passport110(a);break;
  case 'analytics':await analytics110(a);break;
  case 'console':await console110();break;
  case 'routes':await routes110(Number(a||0));break;
  case 'rule110':await rule110(a);break;
  default:return false
 }
 return true
}
async function decision110(id,action,note='',confirmed=false){
 tell('ОСУО опрацьовує запит…');
 const res=await hapi('process/'+id,{action,note,confirmed});
 if(res.id){docs=[];await navigate99('doc:'+res.id);return}
 tell(phase110[res.state]||'Зміни збережено');await navigate99('routes')
}
async function click110(key){
 const [k,a,b,c]=key.split(':');
 switch(k){
  case 'reset110':pending112='';active112='';token='';user=null;reset110();page='home';await render();break;
  case 'submitPhoto110':if(confirm('Дозволити голові ОСУО переглянути фото для погодження?')){await hapi('submit-photo',{});await render()}break;
  case 'issue110':if(confirm('Підтвердити дію з посвідченням? Попередній QR перестане працювати.')){await hapi('card/'+a,{action:c,version:Number(b)});await render()}break;
  case 'end110':if(confirm('Завершити всі інші сеанси?')){await hapi('end-others',{});await render()}break;
  case 'read110':await hapi('read/'+a,{});await navigate99(b||'alerts');break;
  case 'print110':window.print();break;
  case 'csv110':csv110();break;
  case 'reject110':{const note=prompt('Причина відхилення (від 5 символів)');if(note)await decision110(a,'reject',note);break}
  case 'process110':if(b==='sync'||confirm('Підтвердити погодження заяви?'))await decision110(a,b);break;
  case 'copy110':{const r=await hapi('copy/'+a);save110(Uint8Array.from(atob(r.pdf),c=>c.charCodeAt(0)),'application/pdf','OSUO-'+a+'.pdf');break}
  default:return false
 }
 return true
}
async function submit110(key,d,e){
 const [k,a,b]=key.split(':');
 switch(k){
  case 'unlock110':user=(await hapi('unlock',{pin:d.pin})).user;locked110=false;await afterGate112();return true;
  case 'pin110':case 'unpin110':
   if(k==='pin110'&&d.new!==d.repeat)throw Error('PIN не збігається');
   await hapi('pin',{new:d.new||'',current:d.current||''});break;
  case 'issue110':await hapi('card/'+a,{action:'issue',until:d.until,version:Number(b)});break;
  case 'prefs110':await hapi('preferences',{telegram:!!d.telegram});break;
  case 'report110':await navigate99('analytics:'+(d.kind==='year'?d.period.slice(0,4):d.period));return true;
  case 'letter110':{
   const send=e.submitter?.value!=='draft';
   if(send&&d.to==='all'&&!confirm('Надіслати всім активним директорам?'))return true;
   const r=await hapi('mail',{...d,send,draft:a,revision:Number(b)});tell(send?'Надіслано адресатам · '+r.count:'Чернетку збережено');await navigate99('mail:'+(send?'out':'draft'));return true
  }
  case 'school110':await hapi('school/'+encodeURIComponent(a),{pupils:Number(d.pupils),staff:Number(d.staff),rev:Number(b),team:d.team,published:!!d.published,photo:await schoolImage110(d.photo,d.remove_photo),logo:await schoolImage110(d.logo,d.remove_logo)});break;
  case 'config110':{
   const order=Array.from(document.querySelectorAll('[data-row110]'),el=>el.dataset.row110);
   const stamp=v=>d.clear||!v?0:Math.floor(new Date(v).getTime()/1000);
   await hapi('config',{theme:d.theme,order,off:order.filter(x=>!['console','security'].includes(x)&&!d['on_'+x]),rev:Number(a),start:stamp(d.start),end:stamp(d.end),message:d.message});
   await navigate99('home');return true
  }
  case 'rule110':await hapi('rule/'+a,{rev:Number(b),icon:d.icon||'file',button:d.button||'Подати заяву',extra:d.extra||'',action:d.action||'routes',home:!!d.home,active:!!d.active,template:d.template,review:d.review,sign:d.sign,mapping:Object.fromEntries(mapping110.map((k,i)=>[k,d['map'+i]]))});break;
  case 'send110':if(!d.confirmed)throw Error('Спочатку підтвердьте доступ до PDF');await decision110(a,'send','',true);return true;
  default:return false
 }
 tell('Зміни збережено');await render();return true
}



// ОСУО Mobile 111. Tokens remain in memory. WebAuthn receives a fresh server challenge.
Object.assign(paths,{
 telegram112:'<path d="M2 11 21 3l-3 18-7-5-3 3v-5L18 6l-12 7z" stroke-linejoin="round"/>',
 face111:'<path d="M3 8V5a2 2 0 012-2h3m8 0h3a2 2 0 012 2v3m0 8v3a2 2 0 01-2 2h-3M8 21H5a2 2 0 01-2-2v-3M8 8v2m8-2v2m-4-1v4l-1 1m-3 2q4 3 8 0"/>',
 phone111:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4m-3 14h2"/>',
 install111:'<path d="M12 3v12M7 8l5-5 5 5M6 11H4v10h16V11h-2"/>',
 pair111:'<path d="M9 5H5a3 3 0 00-3 3v8a3 3 0 003 3h4m6 0h4a3 3 0 003-3V8a3 3 0 00-3-3h-4M7 12h.1m5 0h.1m5 0h.1"/>'
});
const standalone111=()=>window.navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
const apple111=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const supp111=()=>!!(window.isSecureContext&&window.PublicKeyCredential&&navigator.credentials?.create&&navigator.credentials?.get);

// ОСУО 112. Persistent storage holds a public credential selector only.
const logoURL113='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIiB3aWR0aD0iMTkyIiBoZWlnaHQ9IjE5MiI+CjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYmciIHgxPSIuMDgiIHkxPSIuMDUiIHgyPSIuOCIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiMxMzJmNGEiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMwODE4MmYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0icGFnZSIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiNjM2ZmZjQiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM2OGRmZDQiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz4KPHJlY3Qgd2lkdGg9IjUxMiIgaGVpZ2h0PSI1MTIiIGZpbGw9InVybCgjYmcpIi8+CjxwYXRoIGQ9Ik0yNTYgMTA3TDQyMiAxOTBMMjU2IDI3M0w5MCAxOTBaIiBmaWxsPSJ1cmwoI3BhZ2UpIi8+CjxwYXRoIGQ9Ik0xMTEgMjMybDEzMSA2NnYxMDhMMTExIDM0MHoiIGZpbGw9IiNlZmZhZmYiLz4KPHBhdGggZD0iTTI3MCAyOThsMTMxLTY2djEwOGwtMTMxIDY2eiIgZmlsbD0iIzkzYzlmZiIvPgo8cGF0aCBkPSJNMjU2IDE1OWw2MSAzMS02MSAzMS02MS0zMXoiIGZpbGw9IiMxMDI5NDQiLz4KPC9zdmc+Cg==';
const tgContext112=()=>Boolean(window.Telegram?.WebApp?.initData||$('telegram-sdk'));
const app112=()=>standalone111()&&!tgContext112();
const storageKey112='osuo.mobile.credential.'+new URL('.',location.href).pathname;
const isID112=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,1600}$/.test(v);
const faceLabel112=apple111?'Face ID або Touch ID':'Біометрія пристрою';
const enterLabel112=apple111?'Увійти з Face ID':'Розблокувати пристроєм';
let pending112='',active112='',prep112=null,authBusy112=false;
const devicePreference112=storageKey112+'.discovery';
function needsPicker112(){
 try{return app112()&&localStorage.getItem(devicePreference112)==='1'}catch{return false}
}
function notePicker112(){
 if(app112())try{localStorage.setItem(devicePreference112,'1')}catch{}
}

function remembered112(){
 if(!app112())return '';
 try{const id=localStorage.getItem(storageKey112);return isID112(id)?id:''}catch{return ''}
}
function remember112(id){
 if(!app112()||!isID112(id))return false;
 if(remembered112()&&remembered112()!==id)forget112();
 try{localStorage.setItem(storageKey112,id)}catch{}
 active112=remembered112()===id?id:'';
 if(!active112)tell('Пристрій не зберіг налаштування. Перевірте дозвіл на збереження даних сайту.');
 return !!active112
}
function forget112(){
 pending112='';active112='';prep112=null;
 if(app112())try{localStorage.removeItem(storageKey112);localStorage.removeItem(devicePreference112)}catch{}
}
async function keyHash112(id){
 const bytes=new TextEncoder().encode(id);
 const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
 return Array.from(digest,b=>b.toString(16).padStart(2,'0')).join('')
}
function tgPanel112(){
 return '<div class="badge112 tg112">'+icon('telegram112')+'</div><h1>Вхід до ОСУО</h1>'+
 '<p>Скористайтеся своїм обліковим записом Telegram.</p>'+
 '<button class="primary full keyBtn111" type="button" data-go="login">'+icon('telegram112')+'Увійти через Telegram</button>'
}
function quickPanel112(){
 return '<div class="badge112">'+icon('face111')+'</div><h1>З поверненням!</h1>'+
 '<p>Підтвердьте вхід на цьому пристрої.</p>'+
 '<button class="primary full keyBtn111" data-go="quick112" type="button">'+icon('face111')+enterLabel112+'</button>'+
 btn('Інший спосіб входу','all112','back111 full')+btn('Забути цей пристрій','forget112','back111 full')
}
function choices112(){
 const installed=app112();
 return '<h1>'+(installed?'Перший вхід':'Вхід до кабінету')+'</h1>'+
 '<p>'+(installed?'Підтвердьте свій обліковий запис один раз. Потім можна буде входити за допомогою '+(apple111?'Face ID.':'біометрії.'):'Оберіть спосіб входу. У браузері профіль не запам’ятовується.')+'</p>'+
 '<div class="options111">'+
 action111('pair111','telegram112','Код із ОСУО','У Telegram відкрийте «Безпека» → «Створити код»')+
 action111('mail111','mail','Електронна пошта','Якщо вхід поштою вже ввімкнено')+
 (supp111()?action111('pass111','face111','У мене вже є ключ ОСУО',installed?'Запам’ятати його для наступних входів':faceLabel112):'')+
 '<div id="phoneSlot112"></div></div>'
}
async function phoneOption112(){
 const spot=$('phoneSlot112');
 if(!spot||!navigator.onLine)return;
 try{
  const r=await api('mobile/options',undefined,45000);
  if(spot.isConnected&&r.passkeys===false){
   document.querySelector('.sign111 [data-go="pass111"]')?.remove();
   const intro=spot.closest('.sheet111')?.querySelector('p');
   if(intro)intro.textContent='Вхід за ключем тимчасово недоступний. Оберіть інший спосіб входу.';
  }
  if(spot.isConnected&&r.phone&&r.origin===location.origin)spot.innerHTML=action111('phone111','phone111','Номер телефону','Підтвердження в Telegram')
 }catch{}
}
function prepare112(button,register=false){
 if(!button||!button.isConnected||!supp111())return;
 const record={button,register,owner:token,at:Date.now(),data:null};
 prep112=record;
 button.disabled=true;button.setAttribute('aria-busy','true');
 const progress=$('progress111');
 if(progress)progress.textContent='Готуємо захищений вхід…';
 record.promise=(async()=>{
  try{
   if(!navigator.onLine)throw Error('Потрібне з’єднання з інтернетом.');
   const start=await api(register?'mobile/register/start':'mobile/login/start',{},60000);
   if(record!==prep112||record.owner!==token||!button.isConnected)return;
   record.data=start
  }catch(e){
   if(record===prep112&&button.isConnected){
    const msg=$('problem111');if(msg)msg.textContent=e.message+' Натисніть кнопку, щоб повторити.';
   }
  }finally{
   if(record===prep112&&button.isConnected){
    button.disabled=false;button.removeAttribute('aria-busy');if(progress)progress.textContent='';
   }
  }
 })()
}
async function perform112(start,register,credentialId='',signal){
 if(!supp111())throw Error('Цей браузер не підтримує ключі доступу.');
 const p=start.publicKey;
 p.challenge=from64111(p.challenge);
 if(p.user)p.user.id=from64111(p.user.id);
 p.hints=['client-device'];
 if(credentialId&&!needsPicker112()){
  if(p.allowCredentials?.length&&!p.allowCredentials.some(k=>k.id===credentialId))throw Error('Цей ключ не належить обраному профілю.');
  p.allowCredentials=[{type:'public-key',id:credentialId,transports:['internal']}]
 }
 for(const k of ['excludeCredentials','allowCredentials'])if(p[k])p[k]=p[k].map(v=>({...v,id:from64111(v.id)}));
 const opts={publicKey:p,signal};
 authBusy112=true;
 try{
  const key=await(register?navigator.credentials.create(opts):navigator.credentials.get(opts));
  if(!key||credentialId&&key.id!==credentialId)throw Error('Пристрій не підтвердив вибраний ключ.');
  const a=key.response,resp={clientDataJSON:to64111(a.clientDataJSON)};
  if(register)resp.attestationObject=to64111(a.attestationObject);
  else Object.assign(resp,{authenticatorData:to64111(a.authenticatorData),signature:to64111(a.signature),userHandle:a.userHandle?to64111(a.userHandle):null});
  if(!register&&!p.allowCredentials?.length&&!resp.userHandle)throw Error('Виберіть ключ ОСУО, збережений у менеджері паролів.');
  if(credentialId&&!resp.userHandle&&!register){
   notePicker112();
   throw Error('Телефону потрібно показати список ключів. Натисніть ще раз та виберіть збережений ключ ОСУО.')
  }
  return {ticket:start.ticket,credential:{id:key.id,rawId:to64111(key.rawId),type:key.type,response:resp}}
 }finally{authBusy112=false}
}
function actionError112(e){
 if(e.name==='AbortError'||e.name==='NotAllowedError')return 'Вхід скасовано або ключ недоступний. Повторіть спробу чи виберіть інший спосіб входу.';
 if(e.name==='InvalidStateError')return 'Ключ уже існує. Оберіть «У мене вже є ключ ОСУО».';
 if(e.name==='SecurityError')return 'Відкрийте ОСУО за її основною HTTPS-адресою.';
 return e.message||'Не вдалося завершити вхід.'
}
async function quickAction112(button,mode){
 if(mobileBusy111||authBusy112||button.disabled)return;
 const reg=mode==='enable112',existing=mode==='link112',quick=mode==='quick112';
 const current=token;
 if(!navigator.onLine){$('problem111').textContent='Для входу потрібен інтернет.';return}
 if(prep112?.button!==button||!prep112.data||prep112.owner!==token||Date.now()-prep112.at>140000){
  $('problem111').textContent='';
  prepare112(button,reg);
  const round=prep112;
  await round?.promise;
  if(round&&round===prep112&&round.data&&button.isConnected)$('progress111').textContent='Готово. Натисніть ще раз для підтвердження.';
  return
 }
 const start=prep112.data;prep112=null;
 const selected=quick?remembered112():'';
 if(quick&&!selected){intro111('all');return}
 mobileBusy111=true;button.disabled=true;const zone=button.closest('.sign111');
 zone.setAttribute('aria-busy','true');$('problem111').textContent='';
 status111('Підтвердьте дію на пристрої…');
 try{
  // Invoke the platform directly in the original tap. Safari needs this gesture.
  const answer=await perform112(start,reg,selected);
  if(current!==token||!button.isConnected)return;
  status111('Перевіряємо підтвердження…');
  const id=answer.credential.id;
  if(reg){
   await api('mobile/register/finish',{...answer,label:apple111?'ОСУО на моєму пристрої Apple':'Мобільна ОСУО'});
   if(current!==token||!button.isConnected)return;
   const saved=remember112(id);
   await complete112();
   if(saved)tell('Швидкий вхід увімкнено');
   return
  }
  if(existing&&!linkedKeys112.includes(await keyHash112(id)))throw Error('Вибрано ключ іншого профілю. Виберіть ключ цього облікового запису.');
  const r=await api('mobile/login/finish',answer);
  if(current!==token||!button.isConnected){closeOld112(r.token);return}
  const resumed=$('veil112')&&current&&r.user&&user&&r.user.telegram_id===user.telegram_id&&r.user.role===user.role;
  const inEditor=resumed&&document.querySelector('#content99 form:not([data-form="unlock110"])')&&page!=='security'&&page!=='credential'&&!page.startsWith('credential');
  if(current)closeOld112(current);
  if(inEditor){
   token=r.token;user=r.user;lastMe=Date.now();remember112(id);clearVeil112();
   return
  }
  if($('veil112')){document.querySelector('#content99')?.replaceChildren();clearVeil112()}
  await session111(r,id)
 }catch(e){
  if(button.isConnected){
   $('problem111').textContent=actionError112(e);
   if(navigator.onLine)prepare112(button,reg);
   else button.disabled=false;
  }else tell(actionError112(e))
 }finally{
  mobileBusy111=false;zone.removeAttribute('aria-busy');
  if(prep112?.button!==button&&button.isConnected){button.disabled=false;status111('')}
 }
}
function closeOld112(old){
 if(!old)return;
 void fetch(apiBase+'/api/auth/logout',{method:'POST',headers:{Authorization:'Bearer '+old,'Content-Type':'application/json'},body:'{}',cache:'no-store',credentials:'omit',keepalive:true}).catch(()=>{})
}
let linkedKeys112=[];
async function offer112(){
 const session=token;
 prep112=null;
 const hero='<div class="brand111"><img src="'+logoURL113+'" width="48" height="48" alt=""><strong>ОСУО</strong></div>';
 document.body.classList.add('signedOut111');
 $('side').replaceChildren();delete $('side').dataset.signature;
 $('main').innerHTML='<div class="sign111">'+hero+'<section class="sheet111"><div class="badge112">'+icon('face111')+'</div>'+
 '<h1>Швидкий вхід</h1><div id="enroll112"></div><div id="progress111" role="status">Перевіряємо пристрій…</div><div id="problem111" role="alert"></div>'+
 btn('Продовжити без налаштування','skip112','back111 full')+'</section></div>';
 const area=$('enroll112');
 try{
  const r=await api('mobile/security',undefined,30000);
  if(token!==session||!area.isConnected)return;
  if(r.passkeys===false){await complete112();tell('Налаштування ключа тимчасово недоступне.');return}
  if(r.origin!==location.origin)throw Error('Використайте основну адресу ОСУО.');
  if(r.needs_transfer){
   status111('');
   area.innerHTML=transferHelp114(r)+btn('Ввести код підключення','transferPair114','primary full');
   return
  }
  const platform=window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable;
  if(platform&&!await platform.call(window.PublicKeyCredential))throw Error('Налаштуйте розблокування телефона та менеджер ключів доступу.');
  if(token!==session||!area.isConnected)return;
  linkedKeys112=r.keys.map(v=>v.id);
  const use=linkedKeys112.length>0;
  area.innerHTML='<p>'+(use?'Оберіть наявний ключ ОСУО один раз.':'Створіть ключ ОСУО один раз. Телефон запропонує зберегти його в менеджері паролів.')+
   ' Наступного разу підтвердьте вхід '+(apple111?'через Face ID, Touch ID або код пристрою.':'біометрією або кодом пристрою.')+'</p>'+
   '<button class="primary full keyBtn111" type="button" data-go="'+(use?'link112':'enable112')+'">'+icon('face111')+
   (use?'Вибрати наявний ключ':apple111?'Увімкнути вхід з Face ID':'Увімкнути швидкий вхід')+'</button>'+
   '<p class="privacy112">Лише для особистого пристрою. Дані біометрії залишаються на телефоні.</p>';
  if(navigator.onLine)prepare112(area.querySelector('button'),!use);else status111('Для налаштування потрібен інтернет.')
 }catch(e){if(area.isConnected){$('progress111').textContent='';$('problem111').textContent=e.message}}
}
async function afterGate112(){
 const id=pending112;pending112='';
 if(app112()&&id)remember112(id);
 else if(app112()&&user?.verified&&supp111()){
  forget112();
  void offer112().catch(e=>tell(e.message));return
 }
 await complete112()
}
async function complete112(){
 prep112=null;linkedKeys112=[];
 page='home';lastMe=Date.now();
 await render();
 if(!user?.verified)return;
 const active=token;
 void api('appearance').then(a=>{if(token===active)applyTheme(a.theme)}).catch(()=>{});void autoSync()
}
async function tgLogin112(){
 if(mobileBusy111||loginBusy||token)return;
 await mobileAction111(async()=>{
  const tg=window.Telegram?.WebApp;
  if(!tg?.initData)throw Error('Немає даних Telegram. Відкрийте ОСУО повторно з кнопки бота.');
  status111('Входимо через Telegram…');
  await login()
 })
}
function telegramReady112(){
 const tg=window.Telegram?.WebApp;
 try{tg?.ready()}catch{}
 const b=document.querySelector('.sign111 [data-go="login"]');
 if(!b)return;
 b.disabled=!tg?.initData;
 status111(tg?.initData?'':'Очікуємо на Telegram…');
 if(!tg?.initData){
  const deadline=Date.now()+6500;
  const ready=()=>{
   if(!b.isConnected||!b.disabled)return;
   if(window.Telegram?.WebApp?.initData){telegramReady112();return}
   if(Date.now()<deadline){setTimeout(ready,100);return}
  status111('');$('problem111').textContent='Telegram не передав дані входу. Відкрийте ОСУО через бота ще раз.';
  b.disabled=false
  };setTimeout(ready,100)
 }
}


// Hide the private screen in the app switcher. After one minute in the background,
// a new server-verified sign-in replaces the former in-memory session.
let hiddenAt112=0;
function clearVeil112(){
 const v=$('veil112');
 if(v){if(v.open)v.close();v.remove()}
 hiddenAt112=0;document.body.classList.remove('covered112');
 const app=document.querySelector('body>.app');if(app)app.inert=false
}
function cover112(){
 if(!active112||!user?.verified||!token||!app112()||authBusy112||$('veil112'))return;
 hiddenAt112=Date.now();
 const v=document.createElement('dialog');v.id='veil112';v.className='veil112';
 v.innerHTML='<img src="'+logoURL113+'" width="62" height="62" alt="ОСУО">';
 v.oncancel=e=>e.preventDefault();
 document.body.appendChild(v);
 document.body.classList.add('covered112');
 document.querySelector('body>.app').inert=true;
 if(v.showModal)v.showModal();else v.setAttribute('open','')
}
function resume112(){
 const v=$('veil112');
 if(!v||v.dataset.locked)return;
 if(!token||!user||Date.now()-hiddenAt112<60000){clearVeil112();return}
 if(!remembered112()||remembered112()!==active112){switch112(false);return}
 v.dataset.locked='true';
 v.innerHTML='<div class="sign111"><section class="sheet111">'+quickPanel112()+
 '<div id="problem111" role="alert"></div><div id="progress111" role="status"></div></section></div>';
 prepare112(v.querySelector('[data-go="quick112"]'))
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)cover112();else resume112()
});
window.addEventListener('pagehide',e=>{
 if(e.persisted&&token){document.body.classList.add('frozen112');document.querySelector('body>.app').inert=true}
});
window.addEventListener('pageshow',e=>{
 if(e.persisted&&document.body.classList.contains('frozen112'))location.reload()
});
function switch112(drop){
 if(drop&&!confirm('Видалити налаштування швидкого входу на цьому пристрої? Сам ключ можна відкликати в розділі «Безпека».'))return;
 if(drop)forget112();
 if(token)closeOld112(token);
 clearVeil112();prep112=null;pending112='';active112='';linkedKeys112=[];
 token='';user=null;reset110();page='home';grants=[];lastMe=0;applyTheme('original');
 intro111('all')
}
function prime112(){
 const trigger=document.querySelector('.sign111 [data-go="quick112"],.sign111 [data-go="pass111"],.sign111 [data-go="enable112"],.sign111 [data-go="link112"]');
 if(trigger&&!mobileBusy111&&!authBusy112&&navigator.onLine&&(!prep112||prep112.button!==trigger||Date.now()-prep112.at>125000||!prep112.data&&!trigger.disabled)){
  prepare112(trigger,trigger.dataset.go==='enable112')
 }
}
window.addEventListener('online',()=>{prime112();void phoneOption112()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)prime112()});
// Never keep the public service awake by polling an idle sign-in screen.
window.addEventListener('focus',()=>{if(!document.hidden)prime112()});
// Handle sign-in synchronously, outside the slow async navigation pipeline.
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-go]');
 if(!b)return;
 const k=b.dataset.go;
 if(!['quick112','enable112','link112','pass111','skip112','forget112','all112','login'].includes(k))return;
 e.preventDefault();e.stopImmediatePropagation();
 if(b.disabled||authBusy112||mobileBusy111)return;
 if(k==='login'){void tgLogin112();return}
 if(k==='all112'||k==='forget112'){switch112(k==='forget112');return}
 if(k==='skip112'){prep112=null;b.disabled=true;document.querySelector('#enroll112')?.replaceChildren();status111('Відкриваємо кабінет…');void complete112().catch(e=>{tell(e.message);b.disabled=false});return}
 void quickAction112(b,k).catch(e=>tell(actionError112(e)))
},true);


let install111=null,otpAddress111='',mobileBusy111=false;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();install111=e;});
window.addEventListener('appinstalled',()=>{install111=null;tell('ОСУО встановлено')});
function installInfo111(){
 if(standalone111()||tgContext112())return '';
 return `<details class="install111"><summary>${icon('install111')} Як встановити ОСУО</summary>
 <p><b>iPhone</b> · Відкрийте сторінку в Safari. У меню «Поділитися» виберіть «На початковий екран» і ввімкніть «Відкрити як вебпрограму».</p>
 <p><b>Android</b> · У меню Chrome виберіть «Установити» або «Додати на головний екран».</p>
 <button type="button" class="secondary full" data-go="install111">Встановити на пристрій</button></details>`
}
const action111=(action,img,text,fine='')=>`<button type="button" class="option111" data-go="${action}">${icon(img)}<span>${E(text)}${fine?'<small>'+E(fine)+'</small>':''}</span>${icon('arrow')}</button>`;
async function method111(view){
 intro111(view);
 const panel=document.querySelector('.sheet111');
 try{
  const r=await api('mobile/options',undefined,20000);
  if(!panel?.isConnected)return;
  if(r.origin!==location.origin){
   panel.innerHTML=btn('‹  До способів входу','start111','back111')+'<h1>Мобільна ОСУО</h1><p>Для цього способу входу відкрийте основний сайт ОСУО.</p><a href="'+E(r.url)+'">'+E(r.url)+'</a>';
   return
  }
  if(view==='phone'&&!r.phone||view==='mail'&&!r.email){
   panel.innerHTML=btn('‹  До способів входу','start111','back111')+'<h1>Спосіб входу недоступний</h1><p>'+(view==='phone'?'Адміністратор ще не підключив Telegram Login.':'На сервері не налаштовано поштовий сервіс.')+' Для першого входу скористайтеся одноразовим кодом із чинного кабінету.</p>'+btn('Ввести код ОСУО','pair111','primary full');
  }
 }catch{}
}
function intro111(view='start',problem=''){
 document.body.classList.add('signedOut111');
 const tg=tgContext112(),known=app112()&&supp111()&&remembered112();
 prep112=null;releaseHolder101();clearVeil112();
 const hero=`<div class="brand111"><img src="${logoURL113}" width="48" height="48" alt=""><div><strong>ОСУО</strong><small>Управління освітою</small></div></div>`;
 let content='';
 if(view==='pair'){
  content=`<h1>Підключити пристрій</h1><p>Увійдіть у мініапку ОСУО в Telegram. У розділі «Безпека» натисніть «Створити код». Введіть його тут протягом 5 хвилин.</p>`+
   form('pair111',input110('code','Код із 12 символів','','text','required autocomplete="one-time-code" autocapitalize="characters" maxlength="20" placeholder="XXXX XXXX XXXX"'),'Підключити')
 }else if(view==='mail'){
  content=`<h1>Вхід через пошту</h1><p>Використайте підтверджену адресу. Спочатку ввімкніть вхід через пошту в розділі «Безпека».</p>`+form('mail111',input110('email','Електронна пошта',otpAddress111,'email','required autocomplete="email" maxlength="254"'),'Отримати код')
 }else if(view==='otp'){
  content=`<h1>Перевірте пошту</h1><p>Якщо вхід дозволено, код надійде на <b>${E(otpAddress111)}</b>. Він діє 5 хвилин.</p>`+
   form('otp111',input110('code','Код із листа','','text','required inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6"'),'Увійти')+btn('Змінити адресу або надіслати ще раз','mail111','secondary')
 }else if(view==='phone'){
  content=`<h1>Вхід за номером</h1><p>Telegram попросить підтвердити номер і дозволити передати його ОСУО. Виберіть той самий обліковий запис, що й у мініапці.</p><p>ОСУО перевірить номер і Telegram ID. Номер у базі ОСУО не зберігається.</p>`+btn('Продовжити в Telegram','openPhone111','primary full')
 }else if(tg){
  content=tgPanel112()
 }else if(known&&view==='start'){
  content=quickPanel112()
 }else{content=choices112()}
 $('main').innerHTML=`<div class="sign111">${hero}<section class="sheet111">
 ${view!=='start'&&view!=='all'?btn('‹  До способів входу','start111','back111'):''}
 ${content}<div role="alert" id="problem111">${E(problem)}</div><div role="status" id="progress111"></div>
 </section><div id="offline111" ${navigator.onLine?'hidden':''}>Немає мережі. Для входу та роботи з документами потрібен інтернет.</div>
 <div class="other111">${btn('Перевірити документ','verify','back111')}${installInfo111()}</div>
 <small class="about111">ОСУО · Незалежна недержавна система</small></div>`;
 $('side').replaceChildren();delete $('side').dataset.signature;
 if(tg){telegramReady112();return}
 void phoneOption112();prime112()
}
function status111(message){
 const t=$('progress111');if(t)t.textContent=message;
}
for(const ev of ['online','offline'])window.addEventListener(ev,()=>{if($('offline111'))$('offline111').hidden=navigator.onLine});
async function mobileAction111(fn){
 if(mobileBusy111)return;
 mobileBusy111=true;
 const root=document.querySelector('.sign111');
 if(root){root.setAttribute('aria-busy','true');if($('problem111'))$('problem111').textContent='';status111('Підключення до ОСУО…')}
 try{return await fn()}
 catch(e){
  let msg=e.message||'Спробуйте знову';
  if(e.name==='NotAllowedError'||e.name==='AbortError')msg='Підтвердження скасовано або час минув. Можна увійти за допомогою коду ОСУО.';
  if(e.name==='InvalidStateError')msg='Цей ключ доступу вже додано на пристрої.';
  if(e.name==='SecurityError')msg='Відкрийте офіційну HTTPS-адресу ОСУО у Safari або Chrome.';
  if($('problem111'))$('problem111').textContent=msg;else tell(msg)
 }finally{mobileBusy111=false;root?.removeAttribute('aria-busy');if(root?.isConnected)status111('');else if(!prep112)prime112()}
}
async function session111(r,id=''){
 pending112=app112()?id:'';active112='';
 const former=user;
 token=r.token;lastMe=Date.now();otpAddress111='';
 if(r.pin_required){user=null;reset110();locked110=true;grants=[];page='home';loginPin110();return}
 user=r.user;locked110=false;
 if(former&&former.telegram_id!==user.telegram_id){reset110();grants=[]}
 await afterGate112()
}
function from64111(s){
 const raw=atob(s.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-s.length%4)%4));
 return Uint8Array.from(raw,c=>c.charCodeAt(0))
}
function to64111(binary){
 const data=new Uint8Array(binary);let raw='';
 for(let i=0;i<data.length;i+=8192)raw+=String.fromCharCode(...data.subarray(i,i+8192));
 return btoa(raw).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')
}
function credential111(start,register=false,purpose='Вхід до ОСУО'){
 if(!supp111())throw Error('Ключі доступу недоступні. Відкрийте ОСУО в Safari або Chrome.');
 // Make the platform call synchronously from an explicit tap, including on Safari.
 return new Promise((resolve,reject)=>{
  const box=document.createElement('dialog');box.className='approve111';
  box.innerHTML=`<div class="signIcon111">${icon('face111')}</div><h2>${E(purpose)}</h2>
   <p>Підтвердьте дію на пристрої. Система може запропонувати біометрію або код розблокування.</p>
   <button type="button" class="primary full">${register?'Створити ключ':'Підтвердити'}</button>
   <button type="button" class="back111 full">Скасувати</button>`;
  document.body.append(box);
  const [ok,no]=box.querySelectorAll('button');
  const abort=new AbortController();
  const cleanup=()=>{if(box.open)box.close();box.remove()};
  const cancel=()=>{abort.abort();cleanup();reject(Error('Дію скасовано'))};
  box.oncancel=ev=>{ev.preventDefault();cancel()};no.onclick=cancel;
  ok.onclick=async()=>{
   ok.disabled=true;
   try{
    resolve(await perform112(start,register,'',abort.signal))
   }catch(e){reject(e)}finally{cleanup()}
  };
  if(typeof box.showModal==='function')box.showModal();else box.setAttribute('open','');
 })
}
async function step111(data,path,body,ms){
 let label='Підтвердити зміни в ОСУО';
 if(path.includes('mco-requests')||path.includes('hub/process')&&body?.action==='send')label='Передати запит до МЦО';
 else if(path.startsWith('access/')||path.includes('leadership/'))label='Змінити права чи посаду';
 else if(path.startsWith('hub/card/'))label='Змінити посвідчення';
 else if(path==='mobile/transfer/start')label='Дозволити створення ключа на іншому сайті ОСУО';
 else if(path==='mobile/pair/start')label='Створити код входу';
 else if(path==='mobile/register/start')label='Додати ще один ключ';
 else if(path.startsWith('mobile/remove/'))label='Відкликати ключ';
 else if(path==='mobile/settings'||path==='hub/pin')label='Змінити захист входу';
 const current=token;
 let assertion;
 try{assertion=await credential111(data,false,label)}catch(e){throw Error(e.name==='NotAllowedError'?'Пристрій не підтвердив дію. Спробуйте з основного браузера.':e.message)}
 if(!current||current!==token)throw Error('Сеанс змінився');
 const r=await api('mobile/approve',assertion);
 if(current!==token)throw Error('Сеанс змінився');
 return api(path,body,ms,r.proof)
}
function transferHelp114(r){
 return '<p>Ваш ключ діє на <a href="'+E(r.other_url)+'" target="_blank" rel="noopener noreferrer">іншому сайті ОСУО</a>. Там відкрийте «Безпека» → «Підключити інший сайт» і підтвердьте дію ключем. Тут увійдіть через «Код із ОСУО» та створіть окремий ключ.</p>'
}
function securePanel111(r){
 const own=r.passkeys!==false&&location.origin===r.origin&&supp111();
 const device=apple111?'Мій пристрій Apple':/android/i.test(navigator.userAgent)?'Мій Android':'Мій пристрій';
 const add=r.needs_transfer?transferHelp114(r):r.passkeys===false?'<p>Додавання ключів тимчасово недоступне на сервері.</p>':own?form('register111',input110('label','Назва ключа',device,'text','maxlength="45" required'),'Додати ключ доступу'):'<p>Для реєстрації ключа відкрийте ОСУО в основному браузері.</p>';
 const quick=app112()&&own?panel110('Швидкий вхід',remembered112()?
  '<p>Цей застосунок запам’ятав ваш ключ. Після хвилини у фоні знову знадобиться розблокування.</p>'+btn('Вимкнути на цьому пристрої','unlink112','secondary full'):
  '<p>Підтверджуйте повторний вхід на цьому телефоні.</p>'+btn('Налаштувати швидкий вхід','setup112','primary full')):'';
 return quick+panel110('ОСУО на телефоні',
  '<p>Для першого входу відкрийте сайт у Safari або Chrome. Створіть код тут і введіть його на сайті. Не надсилайте код іншим людям.</p>'+
  `<a href="${E(r.url)}" target="_blank" rel="noopener noreferrer" class="url111">${E(r.url)}</a>`+
  btn('Створити код','makePair111','secondary full')+
  (own&&r.keys.length&&r.other_url?'<p>Для першого входу з ключем на <b>'+E(new URL(r.other_url).hostname)+'</b> підтвердьте створення окремого ключа. Старий ключ залишиться чинним.</p>'+btn('Підключити інший сайт','transfer114','secondary full'):'')+
  '<div id="pairOutput111" aria-live="polite"></div>'+installInfo111())+
 panel110('Ключі доступу','<p>Для входу використовується '+(apple111?'Face ID, Touch ID або код пристрою':'розблокування пристрою')+'. Дані біометрії залишаються на пристрої.</p>'+
  r.keys.map(x=>'<div class="savedKey111">'+kv('Назва',x.name)+kv('Створено',dateTime110(x.created))+kv('Останнє використання',dateTime110(x.last))+btn('Відкликати','remove111:'+x.id,'secondary')+'</div>').join('')+add)+
 form('prefs111','<h2>Захист дій</h2>'+
  (r.keys.length?check110('protect','Підтверджувати важливі дії ключем доступу',r.protect)+'<p class="fineprint">Передача до МЦО, зміна ролей, посвідчень та налаштувань захисту вимагатимуть ключ. Це стосується й мініапки. Якщо вона не підтримує ключі, використовуйте браузер. Збережіть доступ до резервного ключа.</p>':'<p>Додайте ключ для підтвердження важливих дій.</p>')+
  (r.mail_ready?check110('email','Дозволити вхід за кодом на підтверджену пошту',r.email):'<p>Вхід через пошту потребує налаштування Brevo.</p>'),'Зберегти способи входу')
}
async function mobileClick111(k){
 switch(k){
  case 'setup112':await offer112();break;
  case 'unlink112':forget112();await render();tell('Швидкий вхід вимкнено на цьому пристрої');break;
  case 'start111':intro111('all');break;
  case 'transferPair114':switch112(false);intro111('pair');break;
  case 'pair111':intro111('pair');break;
  case 'phone111':void method111('phone');break;
  case 'mail111':void method111('mail');break;
  case 'install111':
   if(install111){await install111.prompt();install111=null}
   else tell(apple111?'У Safari відкрийте «Поділитися» → «На початковий екран».':'Виберіть «Установити» в меню браузера.');
   break;
  case 'openPhone111':
   await mobileAction111(async()=>{
    const p=await api('mobile/phone/start',{});
    const dest=new URL(p.url);
    if(dest.origin!=='https://oauth.telegram.org'||dest.pathname!=='/auth')throw Error('Некоректна адреса Telegram');
    sessionStorage.setItem('oidc111',JSON.stringify({state:p.state,binding:p.binding}));location.assign(dest.href)
   });break;
  case 'transfer114':
  case 'makePair111':
   await mobileAction111(async()=>{
    const r=await api(k==='transfer114'?'mobile/transfer/start':'mobile/pair/start',{}),out=$('pairOutput111');
    if(!out)return;
    out.innerHTML='<b class="pairCode111">'+E(r.code.match(/.{4}/g).join(' '))+'</b><small>Діє 5 хвилин. Залишайтеся в обліковому записі.</small>';
    if(k==='transfer114')out.innerHTML+='<p>Введіть код тільки на <b>'+E(new URL(r.url).hostname)+'</b> у розділі «Код із ОСУО». Він дозволяє додати ключ. Нікому його не передавайте.</p>';
    const code=out.firstChild;setTimeout(()=>{if(code.isConnected)out.textContent='Час дії коду минув'},300000)
   });break;
  default:
   if(!k.startsWith('remove111:'))return false;
   if(confirm('Відкликати цей ключ та закрити інші сеанси?'))await mobileAction111(async()=>{await api('mobile/remove/'+encodeURIComponent(k.slice(10)),{});
    if(remembered112()&&await keyHash112(remembered112())===k.slice(10))forget112();
    await render()})
 }
 return true
}
async function mobileSubmit111(k,d){
 if(!['pair111','mail111','otp111','register111','prefs111'].includes(k))return false;
 await mobileAction111(async()=>{
  if(k==='pair111'){await session111(await api('mobile/pair/finish',{code:d.code.trim()}));return}
  if(k==='mail111'){otpAddress111=d.email.trim();await api('mobile/mail/start',{email:otpAddress111});intro111('otp');return}
  if(k==='otp111'){await session111(await api('mobile/mail/finish',{email:otpAddress111,code:d.code.trim()}));return}
  if(k==='register111'){
   const start=await api('mobile/register/start',{});
   const answer=await credential111(start,true,'Додати ключ ОСУО');
   await api('mobile/register/finish',{...answer,label:d.label});
   if(app112())remember112(answer.credential.id);
   tell('Ключ додано');
  }else{await api('mobile/settings',{protect:!!d.protect,email:!!d.email});tell('Збережено')}
  await render()
 });
 return true
}
async function finishPhone111(){
 const cb=window.osuoCallback111;delete window.osuoCallback111;
 intro111();
 await mobileAction111(async()=>{
  const saved=JSON.parse(sessionStorage.getItem('oidc111')||'null');
  sessionStorage.removeItem('oidc111');
  if(!saved||saved.state!==cb.state||!cb.code||cb.error)throw Error('Вхід не підтверджено. Завершіть його в тому самому браузері або скористайтеся кодом ОСУО.');
  await session111(await api('mobile/phone/finish',{code:cb.code,state:cb.state,binding:saved.binding}))
 })
}
if('serviceWorker' in navigator&&location.protocol==='https:'){
 window.addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(e=>console.warn('OSUO 114: перевірте наявність sw.js поруч з index.html',e.name))},{once:true})
}


async function boot991(){
 const boot=document.getElementById('main');
 try{
  if(window.osuoCallback111){document.documentElement.dataset.osuoReady='true';await finishPhone111();return}
  const sch=location.hash.match(/^#school=([a-f0-9]{32})$/);
  if(sch){document.documentElement.dataset.osuoReady='true';frame(header('Перевірка закладу'));try{await publicSchool110(sch[1])}catch(e){frame(header('Сторінка недоступна',e.message))}return}
  const deep=location.hash.match(/^#credential=([A-Za-z0-9_-]{43})$/);if(deep){page='verify';history.replaceState(null,'',location.pathname+location.search);}
  await render();
  document.documentElement.dataset.osuoReady='true';
  if(deep){void verifyCredential100(deep[1]);$('credential-result100')?.scrollIntoView({block:'center'});return;}
 }catch(e){
  console.error('OSUO boot',e);
  if(boot){boot.textContent='Помилка запуску ОСУО: '+String(e.message||e); const retry=document.createElement('button');retry.textContent='Перезавантажити';retry.onclick=()=>location.reload();boot.append(retry);}
  return;
 }
 const sdk=document.getElementById('telegram-sdk');
 if(sdk){
  sdk.addEventListener('load',telegramReady112,{once:true});
  sdk.addEventListener('error',()=>{status111('');if($('problem111'))$('problem111').textContent='Не вдалося завантажити Telegram. Перевідкрийте мініапку.'},{once:true});
  if(window.Telegram?.WebApp?.initData)telegramReady112()
 }
}
void boot991();
setInterval(()=>{if(document.visibilityState==='visible'&&token&&!$('veil112')&&!locked110)void autoSync();},300000);
