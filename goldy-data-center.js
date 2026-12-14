/* Goldy data center — UI pilot only. No network, OAuth, upload or deletion. */
(()=>{'use strict';
const categories=[['english','英语学习记录','Learning records'],['ledger','账目及账单','Ledger records'],['drive','照片与视频','Photos and videos'],['destiny','命理记录','Destiny records'],['marketing','客户档案与店铺数据','Clients and business data'],['period','经期记录','Period records'],['booking','预约记录','Bookings'],['notes','日历与笔记','Calendar and notes']];
const paths={person:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M4 21v-2a8 8 0 0 1 16 0v2',phone:'M7 2h10v20H7z M11 19h2',database:'M3 6a9 3 0 0 0 18 0 9 3 0 0 0-18 0 M3 6v12a9 3 0 0 0 18 0V6 M3 12a9 3 0 0 0 18 0',cloud:'M6 18a5 5 0 0 1-1-10 7 7 0 0 1 13-1 5 5 0 0 1 0 11z',link:'M10 13l4-4 M8 16l-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0 M16 8l1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0',refresh:'M20 7a9 9 0 0 0-15-2L2 8 M2 3v5h5 M4 17a9 9 0 0 0 15 2l3-3 M17 16h5v5',history:'M3 12a9 9 0 1 0 3-7 M3 3v6h6 M12 7v5l3 2',folder:'M3 5h7l2 3h9v12H3z',download:'M12 3v12 M7 10l5 5 5-5 M4 16v5h16v-5',trash:'M3 6h18 M8 6V3h8v3 M6 6l1 15h10l1-15 M10 10v7 M14 10v7',check:'M4 12l5 5L20 6'};
const svg=(name)=>{const e=document.createElementNS('http://www.w3.org/2000/svg','svg');e.setAttribute('viewBox','0 0 24 24');e.setAttribute('aria-hidden','true');const p=document.createElementNS(e.namespaceURI,'path');p.setAttribute('d',paths[name]);e.append(p);return e};
const node=(tag,cls,copy)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(copy!=null)e.textContent=copy;return e};
function mount({lang,openAccount,user}){
 const en=lang==='en',t=(z,e)=>en?e:z,key='goldy.marketing.data-preferences.v1.'+(user?.uid||'guest');
 let state={official:false,personal:false,types:[]};try{const v=JSON.parse(localStorage.getItem(key)||'null');if(v){state.official=v.official===true;state.personal=v.personal===true;state.types=categories.filter(([id])=>Array.isArray(v.types)&&v.types.includes(id)).map(([id])=>id)}}catch{}
 const root=node('section','gdc'), status=node('p','gdc-note'), saveMessage=node('p','gdc-note');saveMessage.setAttribute('role','status');
 const text=(z,e)=>t(z,e),card=(z,e)=>{const c=node('section','gdc-card');c.append(node('h3','',t(z,e)));root.append(c);return c};
 function row(parent,icon,title,desc,end){const r=node('div','gdc-row'),copy=node('div','gdc-copy');copy.append(node('strong','',title),node('small','',desc));r.append(svg(icon),copy);if(end)r.append(end);parent.append(r);return r}
 const update=()=>{status.textContent=t('计划保存方式：','Preferred storage: ')+(state.official&&state.personal?t('本机＋双云备份','Device + both clouds'):state.official?t('本机＋官方云端','Device + Goldy cloud'):state.personal?t('本机＋个人云盘','Device + personal Drive'):t('仅本机','Device only'));};
 function save(){try{localStorage.setItem(key,JSON.stringify(state));saveMessage.textContent=t('偏好已保存在本机；尚未启用云服务。','Preference saved on this device; cloud services are not enabled.')}catch{saveMessage.textContent=t('本机保存失败，本次选择可能不会保留。','Could not save locally; this choice may not persist.')}update()}
 function toggle(parent,icon,title,desc,field){const label=node('label','gdc-switch'),i=node('input');i.type='checkbox';i.checked=state[field];i.setAttribute('aria-label',title);i.onchange=()=>{state[field]=i.checked;save()};label.append(i);row(parent,icon,title,desc,label)}
 const account=card('我的账号','My account');const manage=node('button','gdc-action',t('账号管理','Manage account'));manage.type='button';manage.onclick=openAccount;row(account,'person','Goldy Account',user?.email||t('登录或管理账号','Sign in or manage account'),manage);
 const storage=card('数据保存与备份','Data & backup');
 storage.append(node('p','gdc-note',t('您的数据，您来掌控。请选择希望保存的位置。','Your data, your choice, your control. Choose where to keep it.')));
 row(storage,'phone',t('本机保存','On this device'),t('本机设置已支持；营销业务仍为演示','Local preferences supported; business data is demo only'),node('span','gdc-state',t('本机','Local')));
 toggle(storage,'database',t('Goldy 官方云端','Goldy cloud'),t('账号同步与恢复 · 待接通','Account sync & recovery · Pending'),'official');
 toggle(storage,'cloud',t('我的个人云盘','My Google Drive'),t('独立备份 · 尚未绑定','Independent backup · Not connected'),'personal');
 storage.append(status,saveMessage);update();
 const choices=card('选择备份内容','Choose backup content');
 choices.append(node('p','gdc-note',t('全系列备份偏好（本机预览），未来按应用独立生效。','Goldy Apps backup preferences (local preview); future per-app controls.')));
 for(const [id,z,e] of categories){const l=node('label','gdc-choice'),i=node('input');i.type='checkbox';i.checked=state.types.includes(id);i.onchange=()=>{state.types=i.checked?[...new Set([...state.types,id])]:state.types.filter(x=>x!==id);save()};l.append(node('span','',t(z,e)),i);choices.append(l)}
 const data=card('我的数据管理','My data');
 const actions=[['link','绑定个人云盘','Connect Google Drive','一次绑定，全系列通用','Connect once across Goldy Apps'],['refresh','立即同步与备份','Sync and back up now','手动保存选定内容','Save selected content'],['history','历史备份与恢复','Backup history & restore','保留历史版本','Keep previous versions'],['folder','打开我的个人云盘','Open personal Drive','查看独立备份文件','View your backup files'],['download','下载我的全部数据','Download all my data','支持下载与迁移','Download and migrate'],['link','解除个人云盘绑定','Disconnect personal Drive','保留个人云盘已有文件','Keep existing Drive files'],['trash','删除官方云端数据','Delete Goldy cloud data','停止官方同步；不影响本机及个人云盘','Stop official sync; keep local and Drive copies']];
 for(const [icon,z,e,dz,de] of actions){const r=row(data,icon,t(z,e),t(dz,de),node('span','gdc-pending',t('待开通','Pending')));r.classList.add('gdc-pending-row');if(icon==='trash')r.classList.add('gdc-danger')}
 root.append(node('p','gdc-note',t('当前仅上线个人中心界面和本机偏好，不会上传、同步、删除或绑定任何数据。','This release provides the personal center and local preferences only. No data is uploaded, synced, deleted or connected.')));
 return root;
}
window.GoldyDataCenter={mount};
})();
