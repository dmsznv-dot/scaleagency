const main = document.querySelector('main')
const toggle = document.querySelector('#toggle')
const categories = ['Иллюстрации','Motion design','UI/UX']
const projects = [
 ['cyber-security','Смелые решения в кибер-безе','c2.webp',0],
 ['integration','Интеграции','c0.webp',0],
 ['motion','Sneak peek','loop.gif',1],
 ['red','Иллюстрация в красном','c1.webp',0],
 ['interface','Интерфейс','2.png',2],
 ['type','Буква А','1.png',0],
 ['character','Персонаж','hero.webp',1]
]
const services = [
 'Изучаем миссию и задачу бренда и подбираем исполнителя, который сохранит аутентичность компании, но привнесёт уникальный стиль.',
 'Придумываем персонажей и оживляем иллюстрации в анимационных роликах.',
 'Проектируем пользовательские сценарии и интерфейсы сайтов и приложений.'
]
const about = [
 'Наша команда внимательно изучит ваш запрос и уточнит все детали, чтобы в задаче не осталось белых пятен, а затем подберёт исполнителя, с которым у вас будет идеальный мэтч.',
 'Мы экспериментируем как художники, но мыслим как бренд. Для успешного проекта главное — взаимопонимание. Это то, что вы найдёте в Scale.',
 'Мы разрабатываем иллюстрации и motion-графику, проектируем веб-дизайн и приложения, создаём понятную и удобную цифровую среду.'
]
const photo = (src,label) => '<img draggable="false" src="assets/'+src+'" alt="'+label+'">'
const button = (href,label) => '<a class="btn" href="'+href+'">'+label+'</a>'
const media = (ids,label) => '<div class="media" role="region" aria-label="'+label+'" data-slides="'+ids.join(',')+'">'+
 ids.map((id,i)=>{
   const [slug,title,src,category]=projects[id]
   return '<a class="slide '+(id===6?'red':'')+'" href="#case/'+slug+'" aria-label="'+title+'" '+(i?'inert':'')+'>'+photo(src,title)+(label==='Избранные работы'?'<span>'+categories[category]+'</span>':'')+'</a>'
 }).join('')+(ids.length>1?'<div class="steps">'+ids.map((id,i)=>'<button aria-label="Показать '+projects[id][1]+'" aria-pressed="'+(i===0)+'"></button>').join('')+'</div>':'')+'</div>'
const home = '<section class="card hero"><div class="info"><h1>Scale — Креативное агентство полного цикла, которое помогает брендам мыслить шире</h1>'+button('https://t.me/scaleagency','Заказать работу')+'</div>'+media([6,0,1],'Избранные работы')+'</section>'+
 '<section class="about"><small>О нас</small><h2>Погружаемся в задачу с головой и делаем то, что любим и умеем:</h2><div class="grid">'+
 ['Изучаем','Ищем','Разрабатываем'].map((t,i)=>'<article><small>0'+(i+1)+'</small><h3>'+t+'</h3><p>'+about[i]+'</p></article>').join('')+'</div></section>'+
 '<section class="services">'+categories.map((t,i)=>'<div class="card"><div class="info"><div><h2>'+t+'</h2><p>'+services[i]+'</p></div>'+button('#works','Посмотреть')+'</div>'+media([[5,0,1,3],[6,2],[4]][i],t)+'</div>').join('')+'</section>'

let cleanup=[]
function slider(el){
 const slides=[...el.querySelectorAll('.slide')], buttons=[...el.querySelectorAll('button')]
 if(slides.length<2)return
 let n=0, start, dragged=false, timer
 function show(i){
   n=(i+slides.length)%slides.length
   slides.forEach((s,j)=>{s.inert=n!==j; buttons[j].setAttribute('aria-pressed',String(n===j))})
   clearTimeout(timer)
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
     timer=setTimeout(()=>show(document.hidden||el.matches(':hover,:focus-within')||start?n:n+1),5500)
 }
 buttons.forEach((b,i)=>b.onclick=()=>show(i))
 el.onkeydown=e=>{
   if(!['ArrowLeft','ArrowRight'].includes(e.key))return
   e.preventDefault()
   const isButton=e.target.tagName==='BUTTON'
   show(n+(e.key==='ArrowRight'?1:-1))
   ;(isButton?buttons:slides)[n].focus({preventScroll:true})
 }
 el.onpointerdown=e=>{
   dragged=false
   if(e.target.closest('button')||e.button!==0)return
   start=[e.clientX,e.clientY]
   e.target.closest('a')?.setPointerCapture(e.pointerId)
 }
 el.onpointercancel=()=>{start=null}
 el.onpointerup=e=>{
   if(!start)return
   const dx=e.clientX-start[0],dy=e.clientY-start[1]
   start=null
   if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy)){dragged=true;show(n-Math.sign(dx))}
 }
 el.addEventListener('click',e=>{if(dragged&&e.detail)e.preventDefault();dragged=false},true)
 cleanup.push(()=>clearTimeout(timer))
 show(0)
}
function menu(open){
 toggle.setAttribute('aria-expanded',String(open))
 document.querySelector('header').classList.toggle('open',open)
}
toggle.onclick=()=>menu(toggle.getAttribute('aria-expanded')!=='true')
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
document.addEventListener('click',e=>{
 if(!e.target.closest('#toggle'))menu(false)
 if(e.target.closest('a')?.hash==='#home'&&location.hash==='#home')scrollTo(0,0)
})
function render(){
 cleanup.forEach(fn=>fn());cleanup=[];menu(false)
 const [page,id]=location.hash.slice(1).split('/')
 const project=projects.find(p=>p[0]===id)
 let active='home'
 if(page==='works'){
   active='works'
   main.innerHTML='<small class="crumb"><a href="#home">‹ Главная</a></small><h1 class="pageTitle">Работы</h1><section class="grid projects">'+projects.map(([slug,title,src,c],i)=>
     '<a class="project" href="#case/'+slug+'"><div class="cover '+(i===6?'red':'')+'">'+photo(src,title)+'</div><div><h3>'+title+'</h3><small>'+categories[c]+'</small></div></a>').join('')+'</section>'
 }else if(page==='contacts'){
   active='contacts'
   main.innerHTML='<small class="crumb"><a href="#home">‹ Главная</a></small><h1 class="pageTitle">Контакты</h1><section class="contact"><h2>Привет, Scale!</h2>'+button('https://t.me/scaleagency','Написать в Telegram')+'</section>'
 }else if(page==='case'&&project){
   active='works'
   const [slug,title,src,c]=project,pr=slug==='cyber-security'
   const images=[src,...(pr?['pr2.webp',...Array.from({length:8},(_,i)=>'positive'+i+'.webp')]:[])]
   main.innerHTML='<small class="crumb"><a href="#works">‹ Работы</a></small><div class="caseTitle"><h1>'+title+'</h1><div><small>'+categories[c]+'</small>'+(pr?'<p>В течение года мы формировали узнаваемый визуальный стиль иллюстраций для журнала о кибербезопасности Positive Research. Для публикаций на Хабре мы использовали фирменные цвета и контрастные образы.</p>':'')+'</div></div><div class="gallery">'+images.map(s=>photo(s,title)).join('')+'</div>'+button('#works','Все работы')
 }else main.innerHTML=home
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+active))
 main.querySelectorAll('.media').forEach(slider)
 document.title=main.querySelector('h1').textContent+(active==='home'?'':' — Scale')
 scrollTo(0,0)
}
window.onhashchange=render
render()
