const header = document.querySelector('header')
const toggle = document.querySelector('#toggle')
const viewer = document.querySelector('dialog')
const image = viewer.querySelector('img')
const tiles = [...document.querySelectorAll('.tile')]
function menu(open) {
  toggle.setAttribute('aria-expanded',String(open))
  header.classList.toggle('open',open)
}
toggle.onclick = () => menu(!header.classList.contains('open'))
document.addEventListener('click', event => {
  if (!event.target.closest('#toggle')) menu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    menu(false)
    toggle.focus()
  }
})
for (const tile of tiles) {
  tile.onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || !viewer.showModal) return
    event.preventDefault()
    const source = tile.querySelector('img')
    image.alt = source.alt
    image.src = source.src
    viewer.showModal()
  }
}
viewer.onclick = () => viewer.close()
viewer.onclose = () => image.removeAttribute('src')
function restoreLink() {
  const hash = location.hash
  if (hash.startsWith('#case/') || hash.startsWith('#works/')) {
    history.replaceState(null,'','#works')
    document.querySelector('#works').scrollIntoView()
  }
}
window.addEventListener('hashchange',restoreLink)
restoreLink()

const order = document.querySelector('#order form')
order.addEventListener('submit', event => {
  event.preventDefault()
  const data = new FormData(order)
  const body = ['Имя: ' + data.get('name'), 'Контакт: ' + data.get('contact'), '', data.get('project')].join('\r\n')
  location.href = order.action + '?subject=' + encodeURIComponent('Заявка на проект — Scale') + '&body=' + encodeURIComponent(body)
})
