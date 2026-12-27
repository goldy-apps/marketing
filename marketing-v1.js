(()=>{'use strict';
const $=id=>document.getElementById(id),app=$('marketing-app'),nav=$('marketing-nav'),dialog=$('booking-dialog');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={home:'M3 10 12 3l9 7v11h-6v-7H9v7H3z',booking:'M4 5h16v16H4z M8 3v5 M16 3v5 M4 10h16',clients:'M16 21v-2a5 5 0 0 0-5-5H8a5 5 0 0 0-5 5v2 M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M17 14a5 5 0 0 1 4 5v2 M16 3a4 4 0 0 1 0 8',marketing:'M3 9h5l12-5v16L8 15H3z M7 15l2 6h3l-2-5',business:'M3 9l2-5h14l2 5 M3 9v3a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0V9 M5 15v6h14v-6 M9 21v-5h6v5',chart:'M3 3v18h18 M7 17v-5 M12 17V8 M17 17V4',settings:'M4 6h16 M4 12h16 M4 18h16 M8 4v4 M15 10v4 M10 16v4',globe:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M3 12h18 M12 3c-6 5-6 13 0 18 M12 3c6 5 6 13 0 18',wallet:'M3 6h18v15H3z M3 6l13-3v3 M16 12h5v5h-5z',plus:'M12 5v14 M5 12h14',check:'M4 12l5 5L20 6',star:'m12 3 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',note:'M5 3h14v18H5z M8 7h8 M8 11h8 M8 15h6',grid:'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z',boxplus:'M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z M12 8v8 M8 12h8',gear:'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7 M12 2v3 M12 19v3 M4.2 4.2l2.1 2.1 M17.7 17.7l2.1 2.1 M2 12h3 M19 12h3 M4.2 19.8l2.1-2.1 M17.7 6.3l2.1-2.1'};
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k]||icons.note}"/></svg>`;
let lang='zh',tab=0,profileOpen=false,bookingMode='client',clientNav='home',employeeMode='reception',selectedDate=dateKey(new Date()),scrollTop=0,scrollLeft=0,calScale=1,activeShortcut='all',rosterMode='week';const SLOT_H=22,MIN_SCALE=1,MAX_SCALE=2.5;const T=(zh,en)=>lang==='zh'?zh:en;
function dateKey(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function offsetDate(s,n){const [y,m,d]=s.split('-').map(Number);return dateKey(new Date(y,m-1,d+n,12));}
const tabs=[['预约','Booking','booking'],['数据','Data','chart'],['员工','Staff','clients'],['运营','Operations','marketing'],['官网','Website','globe']];
const groups={
0:[["快捷操作","Quick actions",[['新增预约','New booking','plus','new'],['顾客签到','Check-in','check'],['快捷收款','Quick payment','wallet']]],["今日待办","Today’s tasks",[['即将开始的预约','Upcoming bookings','booking','calendar'],['待处理事项','Pending tasks','note']]],["预约设置","Booking settings",[['预约规则','Booking rules','settings'],['资源安排','Resource scheduling','booking']]]],
1:[["经营报告","Business reports",[['经营报告','Business report','chart'],['转化分析','Conversion analysis','chart'],['营销绩效','Marketing performance','chart'],['增长分析','Growth analysis','chart'],['客户价值','Client value','chart'],['消费记录','Purchase history','note']]],["财务与系统","Finance and system",[['财务管理','Finance','wallet'],['数据管理','Data management','note']]]],
2:[["员工管理","Staff management",[['员工管理','Staff management','clients'],['账号与权限','Accounts and permissions','settings'],['员工排班','Staff roster','booking'],['客户分配','Client allocation','clients'],['员工提成','Staff commission','chart']]]],
3:[["快捷操作","Quick actions",[['新增客户','New client','clients'],['发布活动','Campaign','marketing'],['客户反馈','Feedback','star']]],["客户资料","Client records",[['客户档案','Client profiles','clients'],['客户分类','Client segments','clients'],['客户偏好','Preferences','star'],['客户授权','Client consent','check'],['沟通记录','Communication history','note']]],["客户关系","Client relationships",[['会员管理','Membership','star'],['客户套餐','Client packages','wallet'],['满意度调查','Satisfaction survey','star'],['投诉管理','Complaints','note'],['流失客户','Inactive clients','clients']]],["营销战略","Marketing strategy",[['市场调查','Market research','chart'],['竞争分析','Competitor analysis','chart'],['市场定位','Market positioning','marketing'],['营销计划','Marketing plan','note'],['定价策略','Pricing strategy','wallet'],['智能营销助手','AI marketing assistant','star']]],["营销执行","Campaign execution",[['营销活动','Campaigns','marketing'],['短信营销','SMS marketing','note'],['自动营销','Marketing automation','settings'],['复购营销','Repeat bookings','booking'],['优惠券','Coupons','wallet'],['套餐推广','Package promotion','star'],['推广渠道','Channels','globe'],['客户推荐','Referrals','clients']]],["商家基础管理","Business settings",[['商家资料','Business profile','business'],['门店管理','Locations','business'],['营业时间','Opening hours','booking'],['服务管理','Services','note']]],["财务与系统","Finance and system",[['支付设置','Payment settings','wallet'],['第三方连接','Integrations','settings'],['系统设置','System settings','settings']]]],
4:[["顾客前台管理","Customer portal",[['顾客页面','Customer portal','globe'],['页面编辑','Page editor','note'],['品牌设计','Brand design','star'],['前台预览','Portal preview','globe'],['网站发布','Website publishing','globe'],['预约二维码','Booking QR code','booking'],['前台功能设置','Portal settings','settings']]]]
};
const staff=[['员工一','Staff 1'],['员工二','Staff 2'],['员工三','Staff 3'],['员工四','Staff 4']];const services=[['专业护理','Specialist care'],['舒缓护理','Relaxation care'],['深层护理','Deep care'],['其他服务','Other service']];const colors=['#c6e5f7','#d1ebdb','#f3cee0','#f6e4ba'];
const shortcutPool=[['new','新增预约','New booking','plus'],['checkin','顾客签到','Check-in','check'],['wallet','快捷收款','Quick payment','wallet'],['upcoming','即将开始的预约','Upcoming bookings','booking'],['pending','待处理事项','Pending tasks','note'],['rules','预约规则','Booking rules','settings'],['resource','资源安排','Resource scheduling','booking'],['roster','排班','Roster','booking']];
const rosterDays=[['周一','Mon','21'],['周二','Tue','22'],['周三','Wed','23'],['周四','Thu','24'],['周五','Fri','25'],['周六','Sat','26'],['周日','Sun','27']];
const rosterCycle=[['每周重复','Repeat weekly'],['每两周重复','Repeat biweekly']];
let rosterStaff=[['员工一','Staff 1'],['员工二','Staff 2'],['员工三','Staff 3'],['员工四','Staff 4'],['前台','Reception']];
// 示例格子：work 带时段；rest 休息；leave 请假；none 未排班
const rosterGrid=[
 [['work','09:00','17:00'],['work','09:00','17:00'],['work','09:00','17:00'],['work','09:00','17:00'],['rest'],['none'],['none']],
 [['work','11:00','19:00'],['work','11:00','19:00'],['work','11:00','19:00'],['rest'],['work','11:00','19:00'],['none'],['none']],
 [['work','09:00','17:00'],['work','09:00','17:00'],['rest'],['leave'],['work','09:00','17:00'],['none'],['none']],
 [['work','09:00','17:00'],['rest'],['work','09:00','17:00'],['work','09:00','17:00'],['work','09:00','17:00'],['none'],['none']],
 [['rest'],['work','09:00','17:00'],['work','09:00','17:00'],['work','09:00','17:00'],['work','09:00','17:00'],['none'],['none']]
];
let shownShortcuts=[];try{shownShortcuts=JSON.parse(localStorage.getItem('goldy.marketing.shortcuts.v1'))}catch{}
if(!Array.isArray(shownShortcuts)||!shownShortcuts.length)shownShortcuts=shortcutPool.map(x=>x[0]);
const folderGlyph='<svg class="drive-shortcut-folder" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7V5h7l3 3h8v12H3z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const today=dateKey(new Date());let serial=0;let bookings=[];
const clock=m=>`${String(9+Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;const parseTime=t=>{const [h,m]=t.split(':').map(Number);return (h-9)*60+m};const guest=n=>T(`客户${n}`,`Client ${n}`);const now=()=>new Date();
const sampleNotice=()=>'';
const stat=(a,b,c=0)=>`<div class="stat"><small>${T(a,b)}</small><div class="demo-value-row"><strong class="demo-value">${c}</strong></div></div>`;
let homeTime=GoldyTime.local(new Date()),homeMode='day';try{const p=localStorage.getItem('goldy.marketing.report-period');if(['year','month','day','hour','week'].includes(p))homeMode=p}catch{}
function demoStartMs(b){return +new Date(b.date+'T'+clock(b.start)+':00')}
function demoEndMs(b){return +new Date(b.date+'T'+clock(b.end)+':00')}
function demoOverview(heading){return GoldyTime.markup({value:homeTime,period:homeMode,lang,theme:'green'})+`${heading}<div class="stats">${stat('预约总数','Bookings',0)}${stat('营业收入','Revenue',0)}${stat('新增客户','New clients',0)}${stat('复约客户','Returning clients',0)}${stat('待服务预约','Upcoming bookings',0)}${stat('客户复购率','Repeat booking rate',0)}${stat('客户满意度','Satisfaction',0)}${stat('已完成预约','Completed bookings',0)}</div>`}
function demoClients(){return `<div class="stats">${stat('累计客户','Total clients',0)}${stat('本月新客','New this month',0)}${stat('本月活跃客户','Active this month',0)}${stat('复购率','Repeat booking rate',0)}</div>`}
function demoMarketing(){return `<div class="stats">${stat('进行中活动','Active campaigns',0)}${stat('本月营销转化','Conversions',0)}${stat('复购率','Repeat booking rate',0)}${stat('营销带来营收','Marketing revenue',0)}</div>`}
function renderGroups(page){let html='';for(const [zh,en,items] of groups[page]){html+=`<h2>${T(zh,en)}</h2><div class="feature-grid">`+items.map(([z,e,k,a])=>z==='商家资料'?`<button class="feature current" type="button" data-action="business-profile">${icon(k)}<span>${T(z,e)}</span></button>`:a?`<button class="feature current" type="button" data-action="${a}">${icon(k)}<span>${T(z,e)}</span></button>`:`<div class="feature planned">${icon(k)}<span>${T(z,e)}</span><small class="planned-label">${T('待开发','Planned')}</small></div>`).join('')+'</div>';}return html;}
function render(){document.documentElement.lang=lang==='zh'?'zh-Hans':'en';nav.setAttribute('aria-label',T('商家后台','Business admin'));nav.innerHTML=tabs.map((x,i)=>`<button type="button" class="nav-item" data-tab="${i}" ${i===tab?'aria-current="page"':''}>${icon(x[2])}<span>${T(x[0],x[1])}</span></button>`).join('');if(tab===3&&profileOpen){renderBusinessProfile();return}if(tab===0){calendar();return;}if(tab===4){websitePage();return;}const titles=[[],['数据总览','Data overview'],['员工管理','Staff management'],['运营管理','Operations management'],['官网','Website']];let html=`<div class="page-heading"><h1>${T(...titles[tab])}</h1></div>`;
if(tab===1)html=demoOverview(html)+demoClients()+demoMarketing();app.innerHTML=html+renderGroups(tab);}
function bookingOverview(){return `<div class="stats booking-overview">${stat('今日预约','Today’s bookings',0)}${stat('待确认','Pending confirmation',0)}${stat('未完成','Incomplete',0)}${stat('已完成','Completed',0)}${stat('已取消','Cancelled',0)}<button type="button" class="stat booking-add" data-action="new" aria-label="${T('新增预约','New booking')}">${icon('plus')}<span>${T('新增','Add')}</span></button></div>`}
function customerPortal(){const items=[['home','首页','Home'],['booking','预约','Booking'],['gift','活动','Campaigns'],['compass','发现','Discover'],['user','我的','My']];const current=items.find(x=>x[0]===clientNav)||items[0];const cards=Array.from({length:4},()=>`<button type="button" class="portal-card" aria-label="${T('卡片','Card')}"></button>`).join('');return `<section class="customer-portal"><div class="portal-card-scroll">${cards}</div><div class="customer-portal-content"><div class="customer-portal-icon">${icon(current[0])}</div><h2>${T(current[1],current[2])}</h2></div><nav class="customer-nav" aria-label="${T('客户官网','Customer portal')}">${items.map(([key,zh,en])=>`<button type="button" data-client-nav="${key}" aria-current="${key===clientNav?'page':'false'}">${icon(key)}<span>${T(zh,en)}</span></button>`).join('')}</nav></section>`}
function employeeSwitcher(){const modes=[['staff-0','员工一','Staff 1'],['staff-1','员工二','Staff 2'],['staff-2','员工三','Staff 3'],['staff-3','员工四','Staff 4'],['reception','前台','Reception'],['permissions','后台设置','Back office']];return `<div class="employee-switcher">${modes.slice(0,5).map(([v,z,e])=>`<button type="button" data-employee-mode="${v}" aria-pressed="${employeeMode===v}">${T(z,e)}</button>`).join('')}<button type="button" data-employee-mode="permissions" aria-pressed="${employeeMode==='permissions'}">${T('后台设置','Back office')}</button></div>`;}
function employeePermissions(){return `<section class="employee-permissions"><h2>${T('后台权限','Permissions')}</h2><div class="permission-grid">${[['查看预约','View bookings'],['预约操作','Booking actions'],['数据访问','Data access'],['员工管理','Staff management']].map(([z,e])=>`<div class="permission-card"><span>${T(z,e)}</span><small>${T('待开发','Planned')}</small></div>`).join('')}</div></section>`;}
const shortcutIcons={all:'grid',new:'plus',checkin:'check',wallet:'wallet',upcoming:'booking',pending:'note',rules:'settings',resource:'booking',roster:'clients'};
function saveShortcuts(){try{localStorage.setItem('goldy.marketing.shortcuts.v1',JSON.stringify(shownShortcuts))}catch{}}
function promoteShortcut(id){if(!id||id==='all')return;const next=[id,...shownShortcuts.filter(x=>x!==id)];if(next.join(',')!==shownShortcuts.join(',')){shownShortcuts=next;saveShortcuts()}}
function shortcutRail(){
  const allSel=activeShortcut==='all';
  const allBtn=`<button type="button" class="drive-shortcut drive-shortcut-all${allSel?' file-folder-selected':''}" data-shortcut="all" aria-pressed="${String(allSel)}"><span class="drive-shortcut-cover">${icon(shortcutIcons.all)}</span><span class="drive-shortcut-label"><span class="drive-shortcut-name">${T('全部','All')}</span></span></button>`;
  const cards=shownShortcuts.map(id=>{const p=shortcutPool.find(x=>x[0]===id);return p?[p[0],T(p[1],p[2])]:null}).filter(Boolean);
  return `<div class="drive-shortcut-bar">${allBtn}<div class="drive-shortcut-scroll">${cards.map(([id,name])=>{const sel=activeShortcut===id;return `<button type="button" class="drive-shortcut${sel?' file-folder-selected':''}" data-shortcut="${id}" aria-pressed="${String(sel)}"><span class="drive-shortcut-cover">${icon(shortcutIcons[id]||'note')}</span><span class="drive-shortcut-label"><span class="drive-shortcut-name">${name}</span></span></button>`}).join('')}</div><button type="button" class="drive-shortcut drive-shortcut-new" data-action="shortcuts-manage" aria-label="${T('新增功能卡片','Add shortcut')}">${icon('boxplus')}<span class="drive-shortcut-new-label">${T('新增','Add')}</span></button></div>`;
}
function adminShortcutPanel(){
  if(activeShortcut==='roster')return `${shortcutRail()}<section class="shortcut-content">${rosterPanel()}</section>`;
  const p=shortcutPool.find(x=>x[0]===activeShortcut);
  const content=activeShortcut==='all'
    ? `<div class="shortcut-empty">${T('选择上方功能卡片查看对应内容。','Select a shortcut above to see its content.')}</div>`
    : `<div class="shortcut-empty"><h2>${p?T(p[1],p[2]):''}</h2><p>${T('内容待开发','Content coming soon')}</p></div>`;
  return `${shortcutRail()}<section class="shortcut-content">${content}</section>`;
}
function openShortcutsManage(){
  dialog.innerHTML=`<div class="dialog-row"><h2>${T('功能卡片','Shortcuts')}</h2><button class="close" type="button" data-dialog="close" aria-label="${T('关闭','Close')}">×</button></div><p class="shortcut-manage-note">${T('勾选要显示在后台设置的功能卡片，取消勾选即可去掉。','Tick the shortcuts to show; untick to remove.')}</p><div class="shortcut-manage-list">${shortcutPool.map(([id,z,e,k])=>{const on=shownShortcuts.includes(id);return `<label class="shortcut-manage-item"><input type="checkbox" data-shortcut-toggle="${id}" ${on?'checked':''}>${icon(k)}<span>${T(z,e)}</span></label>`}).join('')}</div><div class="form-actions"><button class="primary" type="button" data-shortcut-save>${T('保存','Save')}</button></div>`;
  dialog.querySelector('[data-dialog=close]').onclick=()=>dialog.close();
  dialog.querySelector('[data-shortcut-save]').onclick=()=>{const picked=[...dialog.querySelectorAll('[data-shortcut-toggle]:checked')].map(x=>x.dataset.shortcutToggle);const kept=shownShortcuts.filter(id=>picked.includes(id));const added=picked.filter(id=>!kept.includes(id));shownShortcuts=[...kept,...added];saveShortcuts();dialog.close();calendar()};
  dialog.showModal();
}

const defaultRosterColors={work:'#d1ebdb',rest:'#eef0ee',leave:'#f6e4ba',none:'#ffffff'};
let rosterColors={...defaultRosterColors};try{const savedColors=JSON.parse(localStorage.getItem('goldy.marketing.roster-colors.v1')||'null');if(savedColors&&typeof savedColors==='object')rosterColors={...defaultRosterColors,...savedColors}}catch{}
function applyRosterColors(){if(!app)return;for(const k of ['work','rest','leave','none'])app.style.setProperty(`--roster-${k}-bg`,rosterColors[k]||defaultRosterColors[k])}
function saveRosterColors(){try{localStorage.setItem('goldy.marketing.roster-colors.v1',JSON.stringify(rosterColors))}catch{}applyRosterColors()}
function openRosterColorsDialog(){
  const fields=[['work','上班','Work'],['rest','休息','Rest'],['leave','请假','Leave'],['none','未排班','Unassigned']];
  dialog.innerHTML=`<div class="dialog-row"><h2>${T('颜色设置','Color settings')}</h2><button class="close" type="button" data-dialog="close" aria-label="${T('关闭','Close')}">×</button></div><form id="roster-colors-form" class="roster-color-form">${fields.map(([k,z,e])=>`<label class="roster-color-row"><span>${T(z,e)}</span><input type="color" name="${k}" value="${esc(rosterColors[k]||defaultRosterColors[k])}"></label>`).join('')}<div class="form-actions"><button type="button" data-roster-colors-reset>${T('恢复默认','Reset')}</button><button class="primary" type="submit">${T('保存','Save')}</button></div></form>`;
  dialog.querySelector('[data-dialog=close]').onclick=()=>dialog.close();
  dialog.querySelector('[data-roster-colors-reset]').onclick=()=>{for(const [k] of fields){const inp=dialog.querySelector(`input[name="${k}"]`);if(inp)inp.value=defaultRosterColors[k]}};
  dialog.querySelector('#roster-colors-form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.currentTarget);for(const [k] of fields){const v=String(f.get(k)||'').trim();if(/^#[0-9a-fA-F]{6}$/.test(v))rosterColors[k]=v}saveRosterColors();dialog.close()};
  dialog.showModal();
}
/* 20261220-1040: roster (排班) panel inside Back-office view. */
function rosterPanel(){
  const modes=[['week','周排班','Week'],['month','月排班','Month'],['fixed','固定排班','Fixed'],['custom','自定义排班','Custom']];
  const tabs=`<div class="roster-modes">${modes.map(([v,z,e])=>`<button type="button" data-roster-mode="${v}" aria-pressed="${rosterMode===v}">${T(z,e)}</button>`).join('')}</div>`;
  const body=rosterMode==='week'?rosterWeek():rosterMode==='month'?rosterMonth():rosterMode==='fixed'?rosterFixed():rosterCustom();
  return `<section class="roster-panel">${tabs}${body}</section>`;
}
function rosterCellHtml(cell,ri,ci){
  const [type]=cell;
  if(type==='work')return `<td class="roster-cell roster-work"><span>${cell[1]}</span><span>${cell[2]}</span></td>`;
  if(type==='rest')return `<td class="roster-cell roster-rest">${T('休息','Rest')}</td>`;
  if(type==='leave')return `<td class="roster-cell roster-leave">${T('请假','Leave')}</td>`;
  return `<td class="roster-cell roster-none"><button type="button" class="roster-add-shift" data-roster-cell="${ri}:${ci}" aria-label="${T('排班','Assign shift')}" title="${T('排班','Assign shift')}">+</button></td>`;
}
function openRosterRenameDialog(ri){
  const name=T(...rosterStaff[ri]);
  dialog.innerHTML=`<div class="dialog-row"><h2>${T('修改名字','Rename')}</h2><button class="close" type="button" data-dialog="close" aria-label="${T('关闭','Close')}">×</button></div><form id="roster-rename-form" class="form-grid"><label>${T('员工姓名','Staff name')}<input name="name" value="${esc(name)}" required></label><div class="form-actions"><button class="primary" type="submit">${T('保存','Save')}</button></div></form>`;
  dialog.querySelector('[data-dialog=close]').onclick=()=>dialog.close();
  dialog.querySelector('#roster-rename-form').onsubmit=e=>{e.preventDefault();const v=String(new FormData(e.currentTarget).get('name')||'').trim();if(!v)return;rosterStaff[ri]=[v,v];dialog.close();calendar()};
  dialog.showModal();
}
function openRosterStaffDialog(ri){
  const name=esc(T(...rosterStaff[ri]));
  dialog.innerHTML=`<div class="dialog-row"><h2>${name}</h2><button class="close" type="button" data-dialog="close" aria-label="${T('关闭','Close')}">×</button></div><div class="roster-dialog-actions"><button type="button" data-roster-rename="${ri}">${T('修改名字','Rename')}</button><button type="button" data-roster-add-inline>＋ ${T('新增员工','Add staff')}</button></div>`;
  dialog.querySelector('[data-dialog=close]').onclick=()=>dialog.close();
  dialog.querySelector('[data-roster-rename]').onclick=()=>openRosterRenameDialog(ri);
  dialog.querySelector('[data-roster-add-inline]').onclick=()=>{const n=rosterStaff.length+1;const label=`${T('员工','Staff')}${n}`;rosterStaff.push([label,label]);rosterGrid.push(Array(7).fill(['none']));dialog.close();calendar()};
  dialog.showModal();
}
function openRosterShiftDialog(ri,ci){
  const label=`${esc(T(...rosterStaff[ri]))} · ${T(rosterDays[ci][0],rosterDays[ci][1])} ${rosterDays[ci][2]}`;
  dialog.innerHTML=`<div class="dialog-row"><h2>${label}</h2><button class="close" type="button" data-dialog="close" aria-label="${T('关闭','Close')}">×</button></div><div class="roster-dialog-actions"><button type="button" class="primary" data-shift-set="work">${T('上班 09:00–17:00','Work 09:00–17:00')}</button><button type="button" data-shift-set="rest">${T('休息','Rest')}</button><button type="button" data-shift-set="leave">${T('请假','Leave')}</button><button type="button" data-shift-set="none">${T('清空','Clear')}</button></div>`;
  dialog.querySelector('[data-dialog=close]').onclick=()=>dialog.close();
  dialog.querySelectorAll('[data-shift-set]').forEach(btn=>btn.onclick=()=>{const t=btn.dataset.shiftSet;rosterGrid[ri][ci]=t==='work'?['work','09:00','17:00']:[t];dialog.close();calendar()});
  dialog.showModal();
}
function rosterWeek(){
  const heads=rosterDays.map(([z,e,d])=>`<th class="roster-col-head">${T(z,e)}<span class="roster-date">${d}</span></th>`).join('');
  const rows=rosterStaff.map((staff,ri)=>{
    const row=rosterGrid[ri]||Array(7).fill(['none']);
    const cells=row.map((cell,ci)=>rosterCellHtml(cell,ri,ci)).join('');
    return `<tr><td class="roster-name"><div class="roster-name-cell"><button type="button" class="roster-avatar" data-roster-avatar="${ri}" aria-label="${T('员工操作','Staff actions')}：${esc(T(...staff))}">${icon('clients')}</button><span class="roster-name-text">${esc(T(...staff))}</span></div></td>${cells}</tr>`;
  }).join('');
  return `
  <div class="roster-nav"><button type="button" data-roster-nav="prev" aria-label="${T('上一周','Previous week')}">‹</button><span class="roster-range">12/21 – 12/27</span><button type="button" data-roster-nav="next" aria-label="${T('下一周','Next week')}">›</button><button type="button" data-roster-nav="today">${T('今天','Today')}</button><button type="button" data-roster-nav="week">${T('本周','This week')}</button></div>
  <div class="roster-stats">
    <div class="roster-stat"><strong>5 ${T('人','people')}</strong><small>${T('排班人数','Assigned')}</small></div>
    <div class="roster-stat"><strong>202.5 h</strong><small>${T('排班工时','Hours')}</small></div>
    <div class="roster-stat"><strong>1 ${T('人','people')}</strong><small>${T('请假人数','On leave')}</small></div>
  </div>
  <div class="roster-table-scroll"><table class="roster-table"><thead><tr><th class="roster-name-head"><span>${T('员工姓名','Staff')}</span></th>${heads}</tr></thead><tbody>${rows}</tbody></table></div>
  <div class="roster-legend"><span><i class="lg-work"></i>${T('上班','Work')}</span><span><i class="lg-rest"></i>${T('休息','Rest')}</span><span><i class="lg-leave"></i>${T('请假','Leave')}</span><span><i class="lg-none"></i>${T('未排班','Unassigned')}</span><button type="button" class="roster-color-btn" data-action="roster-colors">${T('颜色设置','Colors')}</button></div>
  <div class="roster-actions"><button type="button" data-roster-copy>${T('复制上周','Copy last week')}</button><button type="button" class="primary" data-roster-publish>${T('发布排班','Publish roster')}</button></div>`;
}
function rosterMonth(){return `<div class="shortcut-empty"><p>${T('月排班待开发','Monthly roster coming soon')}</p></div>`;}
function rosterDayGroup(onCount){
  const days=['周一','周二','周三','周四','周五','周六','周日'];
  return `<div class="roster-day-group">${days.map((d,i)=>`<button type="button" data-roster-day="${i}" class="${i<onCount?'on':''}">${d}</button>`).join('')}</div>`;
}
function rosterFixed(){
  const cycle=rosterCycle.map(([z,e],i)=>`<label class="roster-radio"><input type="radio" name="roster-cycle" data-roster-cycle="${i}" ${i===0?'checked':''}><span>${T(z,e)}</span></label>`).join('');
  return `<div class="roster-card">
    <h3>${T('固定排班示例','Fixed shift example')}</h3>
    <label class="roster-field">${T('员工姓名','Staff')}<input class="roster-name-input" value="${T(...rosterStaff[0])}"></label>
    <p class="roster-field-label">${T('选择每周工作日','Select weekdays')}</p>
    ${rosterDayGroup(5)}
    <div class="roster-time-row"><label class="roster-field">${T('上班时间','Start')}<input type="time" value="09:00"></label><label class="roster-field">${T('下班时间','End')}<input type="time" value="17:00"></label></div>
    <p class="roster-field-label">${T('循环方式','Repeat')}</p>
    <div class="roster-cycle-group">${cycle}</div>
    <p class="roster-hint">${T('已选择每周 5 个工作日。','5 weekdays selected.')}</p>
    <p class="roster-desc">${T('固定排班是长期规律，例如每周一、三、五上班，系统自动重复生成。','Fixed shifts are recurring weekly; the system repeats them automatically.')}</p>
  </div>`;
}
function rosterCustom(){
  return `<div class="roster-card">
    <h3>${T('自定义排班示例','Custom shift example')}</h3>
    <label class="roster-field">${T('员工姓名','Staff')}<select>${rosterStaff.map(([z,e])=>`<option>${T(z,e)}</option>`).join('')}</select></label>
    <div class="roster-time-row"><label class="roster-field">${T('开始日期','Start date')}<input type="date" value="2026-12-21"></label><label class="roster-field">${T('结束日期','End date')}<input type="date" value="2026-12-24"></label></div>
    <p class="roster-field-label">${T('选择日期范围内的工作日','Select weekdays in range')}</p>
    ${rosterDayGroup(5)}
    <div class="roster-time-row"><label class="roster-field">${T('上班时间','Start')}<input type="time" value="10:00"></label><label class="roster-field">${T('下班时间','End')}<input type="time" value="18:00"></label></div>
    <div class="roster-time-row"><label class="roster-field">${T('休息开始','Break start')}<input type="time" value="12:00"></label><label class="roster-field">${T('休息结束','Break end')}<input type="time" value="12:30"></label></div>
    <p class="roster-desc">${T('自定义排班只针对自己选定的日期生效，不会永久重复。','Custom shifts apply only to the selected dates and do not repeat permanently.')}</p>
  </div>`;
}
function calendar(){const current=now(),minutes=(current.getHours()-9)*60+current.getMinutes();const slotH=SLOT_H*calScale;let html=`${employeeSwitcher()}${GoldyTime.markup({value:homeTime,period:homeMode,lang,theme:'green'})}${bookingOverview()}<div class="zoom-viewport" tabindex="0" aria-label="${T('预约表格，双指捏合缩放员工区域，左侧时间栏宽度固定','Booking table, pinch to scale staff columns while keeping the time column width fixed')}"><div class="calendar-grid" style="--slot-h:${slotH}px;--grid-h:${109*slotH}px"><div class="corner">${T('时间','Time')}</div>${staff.map(s=>`<div class="staff-head">${T(...s)}</div>`).join('')}<div class="time-axis">${Array.from({length:109},(_,i)=>`<span class="time-label" style="top:calc(${i} * var(--slot-h))">${clock(i*5)}</span>`).join('')}</div>`;
for(let c=0;c<staff.length;c++){html+=`<div class="staff-col">${Array.from({length:108},(_,i)=>`<button class="slot" type="button" style="top:calc(${i} * var(--slot-h));height:var(--slot-h)" data-slot="${c}:${i*5}" aria-label="${T(...staff[c])} ${clock(i*5)} ${T('新增预约','New booking')}"></button>`).join('')}${Array.from({length:10},(_,i)=>`<div class="hour-line" style="top:calc(${i*12} * var(--slot-h))"></div>`).join('')}`;for(const b of bookings.filter(b=>b.date===selectedDate&&b.staff===c)){html+=`<button type="button" class="booking" data-booking="${b.id}" data-type="${b.type}" data-start="${b.start}" data-end="${b.end}" style="top:calc(${b.start} * var(--slot-h) / 5 + 1px);height:calc(${b.end-b.start} * var(--slot-h) / 5 - 2px)"><span>${clock(b.start)}–${clock(b.end)}</span><strong>${esc(b.name||guest(b.guest))}</strong><span>${T(...services[b.type])}</span><span>${b.end-b.start}${T('分钟',' min')}</span></button>`;}if(selectedDate===dateKey(current)&&minutes>=0&&minutes<600)html+=`<div class="now-line" data-minutes="${minutes}" style="top:calc(${minutes} * var(--slot-h) / 5)"></div>`;html+='</div>';}html+=`</div></div><div class="legend">${services.map((s,i)=>`<span><i style="background:${colors[i]}"></i>${T(...s)}</span>`).join('')}</div>`;app.innerHTML=employeeMode==='permissions'?employeeSwitcher()+adminShortcutPanel():html;const vp=app.querySelector('.zoom-viewport');if(vp){bindPinch(vp);vp.scrollTop=scrollTop;vp.scrollLeft=scrollLeft;}}
function clamp(v,a,b){return Math.min(b,Math.max(a,v))}
function applyZoom(vp){
  const grid=vp.querySelector('.calendar-grid');
  if(!grid)return;
  if(!grid.dataset.baseStaffW){const avail=Math.max(0,(vp.clientWidth||340)-52);grid.dataset.baseStaffW=String(Math.max(72,Math.round(avail/staff.length)))}
  const baseStaffW=+grid.dataset.baseStaffW,staffW=Math.round(baseStaffW*calScale),slotH=SLOT_H*calScale;
  grid.style.setProperty('--slot-h',slotH+'px');
  grid.style.setProperty('--grid-h',(109*slotH)+'px');
  grid.style.setProperty('--staff-col-w',staffW+'px');
  grid.style.minWidth=(52+staff.length*staffW)+'px';
}
function bindPinch(vp){
  let d0=0,s0=1;
  const dist=t=>{const a=t.touches[0],b=t.touches[1];return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)};
  applyZoom(vp);
  vp.addEventListener('touchstart',e=>{if(e.touches.length===2){d0=dist(e);s0=calScale}},{passive:true});
  vp.addEventListener('touchmove',e=>{
    if(e.touches.length===2){
      e.preventDefault();
      const s=clamp(s0*dist(e)/d0,MIN_SCALE,MAX_SCALE);
      if(s!==calScale){calScale=s;applyZoom(vp)}
    }
  },{passive:false});
  vp.addEventListener('touchend',()=>{d0=0});
  vp.addEventListener('dblclick',()=>{if(calScale!==1){calScale=1;calendar()}});
}
function go(i){profileOpen=false;bookingMode='client';employeeMode='reception';activeShortcut='all';rosterMode='week';tab=i;render();window.scrollTo(0,0)}
function openBusinessProfile(){tab=3;profileOpen=true;render();window.scrollTo(0,0)}
window.GoldyAppPrefsActions={profile:openBusinessProfile};
function renderBusinessProfile(){
 app.innerHTML=`<div class="page-heading gdc-page-heading"><h1>${T('商家资料','Business profile')}</h1><button type="button" class="gdc-back" data-action="business-profile-back">${T('‹ 返回运营','‹ Back to Operations')}</button></div>`;
 const center=window.GoldyDataCenter;
 if(center){const pane=center.mount({lang,user:window.GoldyAccount?.diagnostics?.().ready===true&&window.GoldyAccount?.state()?.emailVerified?window.GoldyAccount.state():null,openAccount:()=>window.GoldyCompactPrefs?.open('me')});const cards=pane.querySelectorAll('.gdc-card');const notice=document.createElement('p');notice.className='gdc-note';notice.textContent=T('营销业务目前为演示；本机偏好保留。','Marketing is currently a demo; local preferences are retained.');pane.replaceChildren(cards[0],notice);app.append(pane)}
 else{const p=document.createElement('p');p.className='gdc-note';p.textContent=T('商家资料加载失败，请刷新重试。','Business profile failed to load. Refresh and try again.');app.append(p)}
}
window.addEventListener('goldy:marketing-account-state',()=>{if(tab===3&&profileOpen)renderBusinessProfile()});
function openBooking(b=null,c=0,s=0){const item=b||{id:null,date:selectedDate,staff:c,start:s,end:Math.min(s+60,600),guest:12,type:0};dialog.innerHTML=`<div class="dialog-row"><h2>${b?T('预约详情','Booking details'):T('新增预约','New booking')}</h2><button class="close" type="button" data-dialog="close" aria-label="${T('关闭','Close')}">×</button></div><form id="booking-form" class="form-grid"><label>${T('日期','Date')}<input name="date" type="date" value="${item.date}" required></label><label>${T('员工','Staff')}<select name="staff">${staff.map((v,i)=>`<option value="${i}" ${i===item.staff?'selected':''}>${T(...v)}</option>`).join('')}</select></label><label>${T('客户','Client')}<select name="guest">${[...new Set([...Array.from({length:20},(_,i)=>i+1),item.guest])].map(v=>`<option value="${v}" ${v===item.guest?'selected':''}>${guest(v)}</option>`).join('')}</select></label><label>${T('服务','Service')}<select name="type">${services.map((v,i)=>`<option value="${i}" ${i===item.type?'selected':''}>${T(...v)}</option>`).join('')}</select></label><label>${T('开始时间','Start time')}<input name="start" type="time" value="${clock(item.start)}" min="09:00" max="18:45" required></label><label>${T('结束时间','End time')}<input name="end" type="time" value="${clock(item.end)}" min="09:15" max="19:00" required></label><p id="form-error" class="error" role="alert"></p><div class="form-actions"><button class="primary" type="submit">${T('保存预约','Save booking')}</button>${b?`<button type="button" data-dialog="delete">${T('取消此预约','Cancel booking')}</button>`:''}</div></form>`;dialog.querySelector('[data-dialog=close]').onclick=()=>dialog.close();if(b)dialog.querySelector('[data-dialog=delete]').onclick=()=>{bookings=bookings.filter(x=>x.id!==b.id);dialog.close();render()};$('booking-form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.currentTarget),draft={id:item.id||++serial,date:String(f.get('date')),staff:+f.get('staff'),guest:+f.get('guest'),type:+f.get('type'),start:parseTime(String(f.get('start'))),end:parseTime(String(f.get('end')))};const invalid=!(draft.start>=0&&draft.end<=600&&draft.end>draft.start);if(invalid||bookings.some(x=>x.id!==item.id&&x.date===draft.date&&x.staff===draft.staff&&x.start<draft.end&&x.end>draft.start)){$('form-error').textContent=invalid?T('请选择营业时间内的有效时段。','Choose a valid time within opening hours.'):T('此员工该时段已有预约，请调整时间。','This staff member already has a booking at that time.');return}bookings=bookings.filter(x=>x.id!==draft.id);bookings.push(draft);selectedDate=draft.date;dialog.close();go(0)};dialog.showModal();}
document.addEventListener('goldy:timechange',e=>{if(!e.target.classList.contains('gt-green'))return;const {value,period}=e.detail;homeTime=value;homeMode=period;try{localStorage.setItem('goldy.marketing.report-period',period)}catch{}if(tab===0)calendar();else render()});
nav.onclick=e=>{const b=e.target.closest('[data-tab]');if(b)go(+b.dataset.tab)};app.onclick=e=>{const b=e.target.closest('button');if(!b)return;const sc=app.querySelector('.zoom-viewport')||app.querySelector('.calendar-scroll');if(sc){scrollTop=sc.scrollTop;scrollLeft=sc.scrollLeft}if(b.dataset.employeeMode){employeeMode=b.dataset.employeeMode;calendar()}else if(b.dataset.shortcut){const sid=b.dataset.shortcut;activeShortcut=sid;if(sid!=='all')promoteShortcut(sid);if(sid==='new'){openBooking()}else{calendar();const sr=app.querySelector('.drive-shortcut-scroll');if(sr&&sid!=='all')sr.scrollLeft=0}}else if(b.dataset.rosterMode){rosterMode=b.dataset.rosterMode;calendar()}else if(b.dataset.rosterAvatar!==undefined){openRosterStaffDialog(+b.dataset.rosterAvatar)}else if(b.dataset.rosterCell!==undefined){const [ri,ci]=b.dataset.rosterCell.split(':').map(Number);openRosterShiftDialog(ri,ci)}else if(b.dataset.action==='open-settings'){(window.GoldyOnboarding?.openTheme||window.GoldyOnboarding?.openSettings||(()=>{}))()}else if(b.dataset.rosterAdd){rosterStaff.push([T('员工','Staff'),T('员工','Staff')]);rosterGrid.push(Array(7).fill(['none']));calendar()}else if(b.dataset.rosterDay){b.classList.toggle('on')}else if(b.dataset.action==='shortcuts-manage'){openShortcutsManage()}else if(b.dataset.action==='roster-colors'){openRosterColorsDialog()}else if(b.dataset.websiteMode){bookingMode=b.dataset.websiteMode;websitePage()}else if(b.dataset.bookingMode){bookingMode=b.dataset.bookingMode;calendar()}else if(b.dataset.clientNav){clientNav=b.dataset.clientNav;calendar()}else if(b.dataset.date){selectedDate=offsetDate(selectedDate,+b.dataset.date);calendar()}else if(b.dataset.action==='today'){selectedDate=dateKey(now());calendar()}else if(b.dataset.action==='business-profile'){openBusinessProfile()}else if(b.dataset.action==='business-profile-back'){go(3)}else if(b.dataset.action==='calendar'){go(0)}else if(b.dataset.action==='new'){if(tab!==0)go(0);bookingMode='admin';calendar();openBooking()}else if(b.dataset.slot){const [c,s]=b.dataset.slot.split(':').map(Number);openBooking(null,c,s)}else if(b.dataset.booking){const x=bookings.find(x=>x.id===+b.dataset.booking);if(x)openBooking(x)}};app.onchange=e=>{if(e.target.id==='calendar-date'&&e.target.value){selectedDate=e.target.value;calendar()}else if(e.target.dataset.rosterStaff!==undefined){const n=e.target.value.trim()||T('员工','Staff');rosterStaff[+e.target.dataset.rosterStaff]=[n,n]}};
window.GoldyOnboardingAdapter={accountIdentity:{name:'goldy-marketing-registration-pilot',config:{apiKey:'AIzaSyApRDV2p1FXiQ_HjxpqFaRog2Su6ITc-lk',authDomain:'goldy-apps-account.firebaseapp.com',projectId:'goldy-apps-account',appId:'1:374148900270:web:028f906aed275d9214d43f'},stateEvent:'goldy:marketing-account-state'},openSettings:()=>window.GoldyOnboarding?.openTheme(),openBusinessProfile,get hasLanguageButtons(){return true},set(v){this.restore(v);return true},restore(v){lang=v==='en'?'en':'zh';for(const l of ['en','zh'])$(l)?.setAttribute('aria-pressed',String(v===l));render()}};for(const l of ['en','zh'])$(l)?.addEventListener('click',()=>window.GoldyOnboarding?.setLanguage(l));window.GoldyMarketingIncrementalBridge={
 getState:()=>({tab,employeeMode,selectedDate,lang,staff:staff.map(v=>v.slice()),services:services.map(v=>v.slice()),colors:colors.slice(),bookings:bookings.map(v=>({...v}))}),
 saveBooking:(draft)=>{const start=parseTime(draft.start),end=parseTime(draft.end),id=draft.id||++serial;
 if(!(start>=0&&end<=600&&end>start))throw Error('请选择营业时间内的有效时段');
 if(bookings.some(x=>x.id!==id&&x.date===draft.date&&x.staff===draft.staff&&x.start<end&&x.end>start))throw Error('此员工该时段已有预约');
 const item={id,date:draft.date,staff:draft.staff,guest:Number(draft.guest)||1,type:draft.type,start,end,name:draft.name||'',phone:draft.phone||''};
 bookings=bookings.filter(x=>x.id!==id);bookings.push(item);selectedDate=draft.date;go(0);return id},
 setServices:(list)=>{if(!Array.isArray(list)||!list.length||list.some(x=>!x.name||!/^#[0-9a-fA-F]{6}$/.test(x.color)))throw Error('服务设置无效');
 services.splice(0,services.length,...list.map(x=>[x.name,x.name]));colors.splice(0,colors.length,...list.map(x=>x.color));calendar()},
 rerender:()=>render(),
 openTab:(i)=>go(i)
};
applyRosterColors();render();
})();
