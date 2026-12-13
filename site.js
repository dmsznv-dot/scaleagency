const main=document.querySelector('main'), dialog=document.querySelector('dialog')
const categories=['Иллюстрации','Motion design','UI/UX']
const projects=[
 ['cyber-security','Смелые решения в кибер-безе','c2.webp',0],
 ['integration','Интеграции','c0.webp',0],
 ['motion','Sneak peek','loop.gif',1],
 ['red','Иллюстрация в красном','c1.webp',0],
 ['interface','Интерфейс','2.png',2],
 ['type','Буква А','1.png',0],
 ['character','Персонаж','hero.webp',1]]
const photo=(src,title)=>'<img src="assets/'+src+'" alt="'+title+'">'
const art=(id,caption='')=>{
 const [slug,title,src]=projects[id]
 return '<a class="art '+(id===6?'red':'')+'" href="#case/'+slug+'">'+photo(src,title)+caption+'</a>'
}
const lab='<div class="lab">'+Array.from({length:13},(_,i)=>'<button class="tile">'+photo((i+3)+'.webp','Эксперимент '+(i+1))+'</button>').join('')+'</div>'
const about=['Наша команда внимательно изучит ваш запрос и уточнит все детали, чтобы в задаче не осталось белых пятен, а затем подберёт исполнителя, с которым у вас будет идеальный мэтч.','Мы экспериментируем как художники, но мыслим как бренд. Для успешного проекта главное — взаимопонимание. Это то, что вы найдёте в Scale.','Мы разрабатываем иллюстрации и моушн-графику, проектируем сайты и приложения.']
const home='<section class="hero"><div class="panel"><h1>Scale — Креативное агентство полного цикла, которое помогает брендам мыслить шире</h1><a class="btn" href="https://t.me/scaleagency">Заказать</a></div><div class="slider"></div></section>'+
 '<div class="space"><small>О нас</small><h2 class="intro">Погружаемся в задачу с головой и делаем то, что любим и умеем:</h2><div class="grid">'+['Изучаем','Ищем','Разрабатываем'].map((t,i)=>'<article><div><small>0'+(i+1)+'</small><h3>'+t+'</h3></div><p>'+about[i]+'</p></article>').join('')+'</div></div><div class="space">'+
 categories.map((t,i)=>'<section class="service"><div class="panel"><div><h2>'+t+'</h2><p>'+['Изучаем миссию и задачу бренда и подбираем исполнителя, который сохранит аутентичность компании, но привнесёт уникальный стиль.','Придумываем персонажей и оживляем иллюстрации в анимационных роликах.','Проектируем пользовательские сценарии и интерфейсы сайтов и приложений.'][i]+'</p></div><a class="btn" href="#works/'+i+'">Посмотреть</a></div>'+art([5,6,4][i])+'</section>').join('')+'</div>'+
 '<section class="space"><div><small>Лаборатория</small><h2>Сформулировать, в каком стиле видится тот или иной объект дизайна, бывает трудно.</h2><p>Посмотрите работы дизайнеров и иллюстраторов, которые они создали в рамках лаборатории Scale, и используйте их в качестве референсов.</p><a class="btn" href="#lab">Посмотреть</a></div>'+lab+'</section>'
let timer
function render(){
 clearInterval(timer)
 const [page,id]=location.hash.slice(1).split('/'),project=projects.find(p=>p[0]===id)
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(page==='case'?'works':page||'home')))
 if(page==='works'){
 main.innerHTML='<h1 class="space">Работы</h1><div class="filters">'+['Все работы',...categories].map((t,i)=>'<a class="btn '+((id===undefined?0:Number(id)+1)===i?'chosen':'')+'" href="#works'+(i?'/'+(i-1):'')+'">'+t+'</a>').join('')+'</div><section>'+projects.filter(p=>id===undefined||p[3]===Number(id)).map(([slug,t,src,c])=>'<a class="project" href="#case/'+slug+'">'+photo(src,t)+'<h3>'+t+'</h3><small>'+categories[c]+'</small></a>').join('')+'</section>'
 }else if(page==='lab')main.innerHTML='<h1 class="space">Лаборатория</h1><p>Визуальные эксперименты Scale</p>'+lab
 else if(page==='contacts')main.innerHTML='<h1 class="space">Контакты</h1><p>Привет, Scale!</p><a class="btn" href="https://t.me/scaleagency">Написать в Telegram ↗</a>'
 else if(page==='case'&&project){
 const [slug,t,src,c]=project
 const pr=slug==='cyber-security'
 main.innerHTML='<p><a href="#works">← Работы</a> / '+categories[c]+'</p><h1>'+t+'</h1>'+(pr?'<p>В течение года мы формировали узнаваемый визуальный стиль иллюстраций для журнала о кибербезопасности Positive Research. Для публикаций на Хабре мы использовали фирменные цвета и контрастные образы.</p>':'')+'<div class="gallery">'+[src,...(pr?['pr2.webp',...Array.from({length:8},(_,i)=>'positive'+i+'.webp')]:[])].map(s=>photo(s,t)).join('')+'</div><a class="btn" href="#works">Все работы</a>'
 }else{
 main.innerHTML=home
 let n=0
 function slide(){let i=[6,0,1][n];main.querySelector('.slider').innerHTML=art(i,'<span style="--step:'+n+'">'+categories[projects[i][3]]+'</span>');n=(n+1)%3}
 slide()
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>{if(!document.hidden&&!main.querySelector('.slider:hover,.slider:focus-within'))slide()},5500)
 }
 document.title=(main.querySelector('h1')?.textContent||'Scale')+(page&&page!=='home'?' — Scale':'')
 window.scrollTo(0,0)
}
main.onclick=e=>{let tile=e.target.closest('.tile');if(tile){dialog.querySelector('img').src=tile.firstChild.src;dialog.showModal()}}
dialog.onclick=()=>dialog.close()
window.onhashchange=render
render()
