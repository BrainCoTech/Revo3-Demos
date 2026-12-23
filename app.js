(() => {
 const groups=[
 ['all','全部演示','All demos','按首次收录日期排列，最新演示在前。','Ordered by date added, newest first.'],
 ['agent','Agent (Sys 2)','Agent (Sys 2)','从真人示教视频到仿真任务，展示 Agent 辅助的灵巧操作流程。','Explore Agent-assisted dexterous manipulation workflows, from human demonstration videos to simulated tasks.'],
 ['模仿学习','模仿学习 (Sys 1)','Imitation Learning (Sys 1)','从桌面抓取到抽屉任务，观察示教驱动的操作与并行仿真回放。','Demonstration-driven manipulation, from tabletop grasps to drawer tasks and parallel simulated rollouts.'],
 ['强化学习','强化学习 (Sys 0)','RL (Sys 0)','掌内旋转、手臂协作与双手运动。保留训练过程和不同阶段的演示。','In-hand rotation, arm–hand coordination and bimanual motion, including work in training.'],
 ['数据采集','数据采集','Data collection','从真人示教到机器人执行，浏览高效采集多模态操作数据的现场案例。','From human demonstration to robot execution, explore examples of efficient multimodal manipulation data collection.'],
 ['触觉','触觉','tactile','观察接触位置、指尖形变与全手压力，以及操作过程中的同步数据。','Explore contact locations, fingertip deformation, whole-hand pressure and synchronized manipulation data.'],
 ['real-to-sim','Real-to-sim','Real-to-sim','从灵巧手几何、关节运动与触觉的仿真对齐，到翻花绳、解魔方和钢琴演奏等仿真任务。','Explore hand geometry, joint motion and tactile responses in simulation, alongside tasks such as cat’s cradle, Rubik’s Cube solving and piano playing.'],
 ['retargeting','动作重定向','Retargeting','将手套捕捉到的人手动作映射到 Revo3，展示手指跟随与拇指对指。','Map glove-captured human motion onto Revo3, including finger following and thumb opposition.'],
 ['优化生成','优化生成','Grasp generation','面向不同物体几何形状，展示生成的抓取姿态与接触配置。','Generated grasp poses and contact configurations for a variety of object geometries.'],
 ['Ego数据处理','Ego 数据处理','Ego data','将第一视角的人手操作重建为机器人可回放的手部和双臂动作。','Reconstruct egocentric demonstrations as hand and bimanual robot motion.']
 ];
 let lang='zh';try{lang=localStorage.getItem('revo3-language')||'zh'}catch{}if(!['zh','en'].includes(lang))lang='zh';
 let selected='all';const grid=document.querySelector('#demo-grid'),nav=document.querySelector('#categories');
 const order=[84,88,87,89,90,83,77,76,82,78,79,80,86,85,36,56,59,55,52,46,45,71,60,15,14,61,2,49,50,64,44,40,81,75,65,68,66,67,35,10,48,7,37,42,43,4,32,38,57,63,72,21,34,5,1,8,74,73,31,33,62,19,20,41,22,17,23,27,30,13];
 const demos=order.map(n=>window.DEMOS.find(d=>d.id===`demo-${String(n).padStart(2,'0')}`));
 const categories=d=>d.categories||[d.category];
 const belongs=(d,category)=>categories(d).includes(category);
 const categoryRanks = {
  '强化学习': new Map([['demo-83', -6], ['demo-76', -5], ['demo-82', -4], ['demo-78', -3], ['demo-79', -2], ['demo-81', -1.5], ['demo-75', -1]]),
  '数据采集': new Map([['demo-71', -1], ['demo-55', 1], ['demo-52', 2], ['demo-46', 3]]),
  '触觉': new Map([['demo-63', -2], ['demo-72', -1]])
 };
 const chronologicalDemos = [...demos].sort((a,b)=>(b.addedAt || '').localeCompare(a.addedAt || ''));
 const monthlyFocus = {
  '2026-05': {
   zh: '重定向与双手抛接', en: 'Retargeting and bimanual catching',
   detailZh: '从 Manus 手套动作重定向到双手抛接仿真，展示人手运动映射与双手协同接球。',
   detailEn: 'From Manus glove retargeting to bimanual catching in simulation, showing motion mapping and coordinated hand-to-hand transfer.'
  },
  '2026-07': {
   zh: '掌内操作与触觉可视化', en: 'In-hand manipulation and tactile visualization',
   detailZh: '强化学习掌内转球、抓取姿态生成和钢琴训练，与视触觉力响应可视化共同呈现。',
   detailEn: 'RL in-hand rotation, grasp generation and piano training appear alongside visuotactile force-response visualization.'
  },
  '2026-08': {
   zh: '抓取泛化与多模态数据', en: 'Grasp generalization and multimodal data',
   detailZh: '从不同物体位置的双臂抓取，到视触觉形变、六维力和真人示教采集，覆盖操作泛化与数据闭环。',
   detailEn: 'Bimanual grasping across object positions, visuotactile deformation, 6D force sensing and human-guided data collection cover the manipulation data loop.'
  },
  '2026-09': {
   zh: '重定向、触觉与桌面操作', en: 'Retargeting, touch and tabletop manipulation',
   detailZh: '手套和第一视角视频驱动动作重定向，触觉回放同步记录接触，机械臂完成桌面抓取与放置。',
   detailEn: 'Glove and egocentric video drive retargeting, tactile replay records contact, and the arm completes tabletop grasping and placement.'
  },
  '2026-10': {
   zh: '仿真对齐与双手示教', en: 'Simulation alignment and bimanual demonstrations',
   detailZh: 'RevoSim 对齐运动学、动力学和触觉响应，双手示教覆盖叠积木、端盘子、工具操作与多种仿真案例。',
   detailEn: 'RevoSim aligns kinematics, dynamics and tactile response, while bimanual demonstrations cover stacking, tray carrying, tool use and simulation cases.'
  },
  '2026-11': {
   zh: '触觉仿真与 Agentic Real to Sim', en: 'Tactile simulation and Agentic Real to Sim',
   detailZh: '十球触觉、Newton 指尖凝胶、REVEAL 掌内操作与 AgentDex 共同展示触觉建模、强化学习和真实示教重建。',
   detailEn: 'Tactile probes, Newton fingertip gels, REVEAL in-hand manipulation and AgentDex connect tactile modeling, RL and reconstruction from demonstrations.'
  },
  '2026-12': {
   zh: '强化学习与 RevoAgent', en: 'Reinforcement learning and RevoAgent',
   detailZh: '强化学习解魔方、MonoCatch 动态接物、RevoSim 触觉仿真与 RevoAgent 多任务规划集中呈现。',
   detailEn: 'RL cube solving, MonoCatch dynamic catching, RevoSim tactile simulation and RevoAgent multi-task planning take the focus.'
  }
 };
 const $=s=>document.querySelector(s);
 const highlights=[
 [77,'RevoAgent','RevoAgent','从挂上耳机到装好灯泡，对照语言指令、任务拆解和机器人动作。','Follow instructions, planning and execution as the robot hangs headphones and installs a bulb.'],
 [82,'单手还原魔方','Cube solving','一套策略，三个品牌的魔方。对照不同打乱状态下的换握与转动。','One policy, three cube brands. Compare how the hand changes its grip and turns each layer.'],
 [78,'单目接物','MonoCatch','一台 RGB 相机追踪飞来的物体，机械臂移动到落点，手指合拢接住目标。','A single RGB camera tracks each throw as the robot moves to intercept it.'],
 [81,'连续转笔','Pen spinning','一镜到底，原速展示指间转笔的启动、正反转切换和急停。','One continuous take shows the pen starting, changing direction and stopping on command.'],
 [80,'触觉仿真','Tactile simulation','羽毛拂过掌心，球体压上指尖。观察接触压力与指尖形变如何随动作变化。','See how a feather brushing the palm and a sphere pressing against a fingertip change pressure and deformation.'],
 [65,'掌内姿态调整','REVEAL','从小鸭到音箱，手指交替支撑，把不同形状的物体转到指定朝向。','Watch the fingers shift their grip to orient a toy duck, a speaker and other objects.']
 ].map(([n,...v])=>[demos.find(d=>d.id==='demo-'+n),...v]);
 const highlightImage=d=>d.id==='demo-80'?'hero.jpg':d.poster;
 let hero=0;
 function feature(i,move=false){
  hero=(i+highlights.length)%highlights.length;
  const [d,,,zh,en]=highlights[hero];
  $('#still').src=highlightImage(d);$('.visual').classList.toggle('feather',d.id==='demo-80');
  $('#heroName').textContent=d.title[lang];$('#heroCopy').textContent=text(zh,en);
  $('#watch small').textContent=duration(d.duration);
  $('#counter').textContent='0'+(hero+1)+' / 06';
  const strip=$('#strip');
  [...strip.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===hero));
  if(move){const b=strip.children[hero];strip.scrollTo({left:b.offsetLeft-strip.offsetLeft-(strip.clientWidth-b.clientWidth)/2,behavior:'smooth'})}
 }
 function drawReel(){
  $('#strip').replaceChildren(...highlights.map(([d,zh,en],i)=>{
   const b=document.createElement('button');b.innerHTML='<img alt=""><span></span>';b.firstChild.src=highlightImage(d);b.lastChild.textContent=text(zh,en);b.onclick=()=>feature(i,true);return b
  }));feature(hero);
 }
 $('#prev').onclick=()=>feature(hero-1,true);$('#next').onclick=()=>feature(hero+1,true);
 $('#watch').onclick=()=>play(highlights[hero][0],null,$('#watch'),highlights.map(x=>x[0]));
 const tests=[
 ['真机','Real robot',d=>/真机|真实传感器/.test(d.tag.zh)],
 ['仿真','Simulation',d=>d.tag.zh.includes('仿真')||d.id==='demo-04'],
 ['代码开源','Code',d=>!!d.codeUrl],
 ['论文','Paper',d=>!!d.paperUrl]
 ];
 const active=new Set();
 function filterItems(items){
  const words=$('#query').value.toLowerCase().trim().split(/\s+/);
  return items.filter(d=>{
   const body=[...Object.values(d.title),...Object.values(d.caption),...Object.values(d.tag),...categories(d).flatMap(k=>groups.find(g=>g[0]===k).slice(1,3))].join(' ').toLowerCase();
   return words.every(w=>body.includes(w))&&[...active].every(i=>tests[i][2](d))
  })
 }
 function controls(){
  const q=$('#query');q.placeholder=text('搜索演示，如魔方、触觉、MonoCatch','Search demos, e.g. cube, tactile, MonoCatch');q.setAttribute('aria-label',q.placeholder);
  $('#filters').replaceChildren(...tests.map(([zh,en],i)=>{
   const b=document.createElement('button');b.textContent=text(zh,en);b.setAttribute('aria-pressed',active.has(i));b.onclick=()=>{
    if(active.has(i))active.delete(i);else{if(i<2)active.delete(1-i);active.add(i)}
    controls();renderCollection();$('#filters').children[i].focus({preventScroll:true})
   };return b
  }))
 }
 $('#query').oninput=()=>renderCollection();
 $('#clear').onclick=()=>{active.clear();$('#query').value='';selected='all';render();$('#categories').scrollLeft=0};
 function share(d){
  const b=document.createElement('button');b.className='copyLink';const label=text('复制链接','Copy link');b.textContent=label;
  b.onclick=async()=>{const u=new URL(location.href);u.hash=d.id;try{await navigator.clipboard.writeText(u.href);b.textContent=text('已复制','Copied');setTimeout(()=>b.textContent=label,1600)}catch{prompt(label,u.href)}};return b
 }
 let hoverStop=()=>{};
 function preview(wrap,d){
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.connection?.saveData)return;
  let timer,v;
  function stop(){clearTimeout(timer);if(v){v.pause();v.removeAttribute('src');v.load();v.remove();v=null}}
  wrap.onmouseenter=()=>{hoverStop();hoverStop=stop;timer=setTimeout(()=>{
   if(!wrap.isConnected||player.open)return;
   v=document.createElement('video');v.muted=true;v.playsInline=true;v.src=d.src;v.className='hoverclip';wrap.prepend(v);
   v.onplaying=()=>v?.classList.add('ready');v.play().catch(()=>{});
  },500)};wrap.onmouseleave=stop
 }
 function openShared(){
  const d=demos.find(d=>'#'+d.id===location.hash);if(!d||player.open)return;
  if(!selectedDemos().includes(d))$('#clear').click();
  const card=document.getElementById(d.id);card.scrollIntoView({block:'center'});play(d,null,card.querySelector('button'))
 }

 function selectedDemos(){
  if(selected==='all')return filterItems(chronologicalDemos);
  const matches=demos.filter(d=>belongs(d,selected));
  const ranks=categoryRanks[selected];
  if(ranks){
   matches.sort((a,b)=>(ranks.get(a.id) ?? 0) - (ranks.get(b.id) ?? 0));
  }
  return filterItems(matches);
 }
 const text=(zh,en)=>lang==='zh'?zh:en;
 const duration=d=>`${Math.floor(d/60)}:${String(Math.floor(d%60)).padStart(2,'0')}`;
 function pauseAll(except){document.querySelectorAll('video').forEach(v=>{if(v!==except)v.pause()})}
 const player=document.createElement('dialog');player.className='showcase';player.setAttribute('aria-labelledby','showcase-title');
 player.innerHTML='<div class="showcase-head"><div><p class="showcase-count"></p><h2 id="showcase-title"></h2></div><button class="showcase-close" type="button"></button></div><video controls playsinline preload="auto"></video><p class="showcase-status" role="status"></p><div class="showcase-controls"><button class="showcase-prev" type="button"></button><button class="showcase-next" type="button"></button><label><input class="showcase-auto" type="checkbox" checked><span></span></label><button class="showcase-full" type="button"></button></div><p class="showcase-caption"></p><p class="showcase-upnext"></p>';
 document.body.append(player);
 let screen=player.querySelector('video');
 const auto=player.querySelector('.showcase-auto'),status=player.querySelector('.showcase-status');
 let standby=document.createElement('video');standby.preload='auto';standby.playsInline=true;standby.hidden=true;standby.muted=true;standby.setAttribute('aria-hidden','true');player.insertBefore(standby,screen);
 let bufferedId=null;
 function clearStandby(){bufferedId=null;standby.pause();standby.removeAttribute('src');standby.load()}
 function bufferNext(){
  if(!player.open||!auto.checked||playlist.length<2||screen.paused||screen.readyState<3)return;
  let ahead=0;for(let i=0;i<screen.buffered.length;i++){if(screen.buffered.start(i)<=screen.currentTime&&screen.buffered.end(i)>=screen.currentTime)ahead=screen.buffered.end(i)-screen.currentTime}
  if(ahead<Math.min(5,Math.max(0,screen.duration-screen.currentTime))-.2)return;
  const next=playlist[(position+1)%playlist.length];if(bufferedId===next.id)return;
  clearStandby();bufferedId=next.id;standby.src=next.src;standby.load();
 }
 let playlist=[],position=0,returnFocus=null,skipTimer=null,wakeLock=null,loadVersion=0;
 async function keepAwake(){if(!player.open||document.hidden||wakeLock||!navigator.wakeLock)return;try{const lock=await navigator.wakeLock.request('screen');if(!player.open){await lock.release();return}wakeLock=lock;lock.addEventListener('release',()=>{wakeLock=null})}catch{}}
 function showVideo(index){
  clearTimeout(skipTimer);position=(index+playlist.length)%playlist.length;const d=playlist[position],version=++loadVersion;
  player.querySelector('#showcase-title').textContent=d.title[lang];
  player.querySelector('.showcase-count').textContent=`${position+1} / ${playlist.length} · ${groups.find(g=>g[0]===selected)[lang==='zh'?1:2]}`;
  player.querySelector('.showcase-caption').textContent=d.caption[lang];
  player.querySelector('.showcase-upnext').textContent=text('下一段：','Up next: ')+playlist[(position+1)%playlist.length].title[lang];
  const volume=screen.volume,muted=screen.muted,rate=screen.playbackRate;screen.pause();
  if(bufferedId===d.id&&!standby.error){
   const old=screen;screen=standby;standby=old;screen.hidden=false;screen.removeAttribute('aria-hidden');screen.controls=true;standby.hidden=true;standby.controls=false;standby.setAttribute('aria-hidden','true');clearStandby();
  }else{clearStandby();screen.src=d.src}
  screen.volume=volume;screen.muted=muted;screen.playbackRate=rate;standby.muted=true;
  status.textContent='';screen.poster=d.poster;screen.setAttribute('aria-label',d.title[lang]);
  screen.play().catch(()=>{if(player.open&&version===loadVersion)status.textContent=text('点击视频中的播放按钮继续。','Press play in the video to continue.')});
 }
 function play(d,wrap,button,list){hoverStop();
  pauseAll();playlist=list||selectedDemos();returnFocus=button;
  player.querySelector('.showcase-close').textContent=text('关闭 ✕','Close ✕');
  player.querySelector('.showcase-prev').textContent=text('← 上一段','← Previous');player.querySelector('.showcase-next').textContent=text('下一段 →','Next →');
  player.querySelector('.showcase-controls label span').textContent=text('自动连播 · 循环','Autoplay · Loop');
  player.querySelector('.showcase-full').textContent=text('全屏展示','Full screen');
  player.showModal();document.body.classList.add('showcase-open');showVideo(playlist.findIndex(item=>item.id===d.id));keepAwake();
 }
 player.querySelector('.showcase-close').addEventListener('click',()=>player.close());
 player.querySelector('.showcase-prev').addEventListener('click',()=>showVideo(position-1));
 player.querySelector('.showcase-next').addEventListener('click',()=>showVideo(position+1));
 player.querySelector('.showcase-full').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(player.requestFullscreen)await player.requestFullscreen();else status.textContent=text('可使用视频播放器的全屏按钮。','Use the video player’s full-screen button.')}catch{status.textContent=text('可使用视频播放器的全屏按钮。','Use the video player’s full-screen button.')}});
 for(const media of [screen,standby]){
  media.addEventListener('ended',()=>{if(media===screen&&player.open&&auto.checked)showVideo(position+1)});
  media.addEventListener('playing',()=>{if(media!==screen)return;status.textContent='';keepAwake();bufferNext()});
  for(const event of ['progress','timeupdate'])media.addEventListener(event,()=>{if(media===screen)bufferNext()});
  media.addEventListener('error',()=>{if(media!==screen||!player.open)return;status.textContent=text('视频加载失败，可点击下一段。自动连播时将在 5 秒后跳过。','Video could not load. Choose Next; autoplay will skip it in 5 seconds.');if(auto.checked)skipTimer=setTimeout(()=>{if(player.open&&auto.checked)showVideo(position+1)},5000)});
 }
 auto.addEventListener('change',()=>{clearTimeout(skipTimer);if(!auto.checked)clearStandby();else if(screen.ended)showVideo(position+1);else bufferNext()});
 player.addEventListener('close',()=>{++loadVersion;clearTimeout(skipTimer);clearStandby();screen.pause();screen.removeAttribute('src');screen.load();document.body.classList.remove('showcase-open');if(document.fullscreenElement===player)document.exitFullscreen().catch(()=>{});if(wakeLock)wakeLock.release().catch(()=>{});returnFocus?.focus({preventScroll:true})});
 function render(){
  pauseAll();document.documentElement.lang=lang==='zh'?'zh-CN':'en';document.body.lang=lang;
  document.title=text('Revo3 灵巧手演示集合','Revo3 — Demo Collection');
  document.querySelectorAll('[data-zh]').forEach(el=>el.textContent=el.dataset[lang]);
  document.querySelector('.index-mark strong').textContent=demos.length;
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
  nav.setAttribute('aria-label',text('演示分类','Demo categories'));nav.replaceChildren();
  groups.forEach(g=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed',g[0]===selected);b.append(document.createTextNode(g[lang==='zh'?1:2]));const count=document.createElement('small');count.textContent=g[0]==='all'?demos.length:demos.filter(d=>belongs(d,g[0])).length;b.append(count);b.addEventListener('click',()=>{selected=g[0];render();nav.querySelector('[aria-pressed=true]').focus({preventScroll:true})});nav.append(b)});
  const g=groups.find(g=>g[0]===selected);document.querySelector('#section-kicker').textContent=selected==='all'?'THE DEMO COLLECTION':`${String(groups.indexOf(g)).padStart(2,'0')} / REVO3 DEMOS`;
  document.querySelector('#section-title').textContent=g[lang==='zh'?1:2];document.querySelector('#section-description').textContent=g[lang==='zh'?3:4];
  drawReel();controls();renderCollection();
 }
 function demoCard(d,i){
   const card=document.createElement('article');card.className='demo';card.id=d.id;
   const wrap=document.createElement('div');wrap.className='video-wrap';const img=document.createElement('img');img.src=d.poster;img.alt=d.title[lang];img.className='poster';img.loading=i<2?'eager':'lazy';wrap.append(img);
   const b=document.createElement('button');b.type='button';b.className='play-button';b.setAttribute('aria-label',text('播放：','Play: ')+d.title[lang]);b.innerHTML='<span class="play-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3l15 9-15 9z"/></svg></span>';b.addEventListener('click',()=>play(d,wrap,b));wrap.append(b);
   const time=document.createElement('span');time.className='duration';time.textContent=duration(d.duration);wrap.append(time);
   const copy=document.createElement('div');copy.className='demo-copy';const meta=document.createElement('p');meta.className='demo-meta';const labels=categories(d).map(category=>groups.find(g=>g[0]===category)[lang==='zh'?1:2]);meta.textContent=`${labels.join(' · ')} / ${d.tag[lang]}`;
   const title=document.createElement('h3');title.textContent=d.title[lang];const cap=document.createElement('p');cap.className='caption';cap.textContent=d.caption[lang];
   const links=document.createElement('div');links.className='demo-links';
   const open=document.createElement('a');open.href=d.src;open.target='_blank';open.rel='noopener';open.textContent=text('打开视频 ↗','Open video ↗');
   const download=document.createElement('a');
   download.href=d.download4k||d.src;
   download.download=d.download4k?d.path:d.title[lang]+'.mp4';
   download.textContent=d.download4k?text('下载 4K 原片 ↓','Download 4K ↓'):text('下载视频 ↓','Download video ↓');
   links.append(open,download);
   for(const [url,label] of [[d.projectUrl,text('项目主页 ↗','Project ↗')],[d.codeUrl,d.projectUrl?'GitHub ↗':text('代码开源 ↗','Source code ↗')],[d.paperUrl,text('论文 ↗','Paper ↗')]]){
    if(!url)continue;
    const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener';link.textContent=label;links.append(link);
   }
   if(selected==='all' && d.addedAt){
    const date=document.createElement('time');
    date.className='added-date';
    date.dateTime=d.addedAt.slice(0,10);
    date.textContent=date.dateTime;
    copy.append(date);
   }
   preview(wrap,d);links.append(share(d));copy.append(meta,title,cap,links);card.append(wrap,copy);return card;
 }
 const timeline=document.querySelector('#timeline');
 function renderCollection(){
  const items=selectedDemos();
  hoverStop();
  const all=selected==='all'&&!active.size&&!$('#query').value.trim();
  $('#total').textContent=text(items.length+' 条结果',items.length+' results');
  $('#clear').hidden=all;$('#empty').hidden=!!items.length;

  timeline.hidden=!all;
  timeline.replaceChildren();
  grid.replaceChildren();
  grid.classList.toggle('demo-grid',!all);
  grid.parentElement.classList.toggle('with-timeline',all);
  if(!all){
   items.forEach((d,i)=>grid.append(demoCard(d,i)));
   return;
  }
  timeline.setAttribute('aria-label',text('研究时间轴','Research timeline'));
  const heading=document.createElement('h3');
  heading.textContent=text('研究时间轴','Research timeline');
  timeline.append(heading);
  const monthFormat=new Intl.DateTimeFormat(lang==='zh'?'zh-CN':'en',{month:lang==='zh'?'numeric':'long',timeZone:'Asia/Shanghai'});
  let lastYear, lastMonth, yearLinks, monthGrid;
  items.forEach((d,i)=>{
   const month=d.addedAt?.slice(0,7) || 'undated';
   if(month!==lastMonth){
    const year=d.addedAt?.slice(0,4) || '—';
    if(year!==lastYear){
     const yearLabel=document.createElement('strong');
     yearLabel.textContent=year;
     yearLinks=document.createElement('div');
     yearLinks.className='timeline-links';
     timeline.append(yearLabel,yearLinks);
     lastYear=year;
    }
    const monthLabel=d.addedAt?monthFormat.format(new Date(d.addedAt)):text('日期待补','Undated');
    const focus=monthlyFocus[month];
    const section=document.createElement('section');
    section.id='month-'+month;
    section.className='timeline-month';
    const link=document.createElement('a');
    link.href='#'+section.id;
    link.textContent=monthLabel;
    if(focus){
     const topic=document.createElement('span');
     topic.textContent=focus[lang];
     link.append(topic);
    }
    yearLinks.append(link);
    const heading=document.createElement('h3');
    heading.textContent=d.addedAt?text(year+'年'+monthLabel,monthLabel+' '+year):monthLabel;
    section.append(heading);
    if(focus){
     const summary=document.createElement('p');
     summary.textContent=text(focus.detailZh,focus.detailEn);
     section.append(summary);
    }
    monthGrid=document.createElement('div');
    monthGrid.className='demo-grid';
    section.append(monthGrid);
    grid.append(section);
    lastMonth=month;
   }
   monthGrid.append(demoCard(d,i));
  });
 }
 document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{lang=b.dataset.lang;try{localStorage.setItem('revo3-language',lang)}catch{}render()}));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&player.open)keepAwake();else if(document.hidden&&!player.open)pauseAll()});render();window.addEventListener("hashchange",openShared);openShared();
})();

// Animate native disclosures while retaining keyboard and no-JavaScript support.
document.querySelectorAll('.infra-disclosure').forEach(details=>{
 const summary=details.querySelector(':scope > summary');
 const content=details.querySelector(':scope > .infra-content');
 const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
 let animation=null, expanded=details.open;
 summary.setAttribute('aria-expanded',String(expanded));
 details.addEventListener('toggle',()=>{
  if(!animation){expanded=details.open;summary.setAttribute('aria-expanded',String(expanded))}
 });
 summary.addEventListener('click',event=>{
  event.preventDefault();
  const from=details.open?content.getBoundingClientRect().height:0;
  expanded=animation?!expanded:!details.open;
  if(animation){animation.cancel();animation=null}
  summary.setAttribute('aria-expanded',String(expanded));
  if(reducedMotion.matches){details.open=expanded;details.classList.remove('is-animating');return}
  details.open=true;
  const to=expanded?content.scrollHeight:0;
  details.classList.add('is-animating');
  const current=content.animate([{height:`${from}px`},{height:`${to}px`}],{duration:280,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
  animation=current;
  current.finished.then(()=>{
   if(animation!==current)return;
   details.open=expanded;
   animation=null;
   current.cancel();
   details.classList.remove('is-animating');
  }).catch(()=>{});
 });
});
