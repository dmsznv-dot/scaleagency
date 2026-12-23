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
const preview = document.querySelector('.video-tile video')
const player = viewer.querySelector('video')
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
let previewVisible = false
function syncPreview() {
  if (previewVisible && !reducedMotion.matches && !viewer.open && !document.hidden) {
    preview.play().catch(() => {})
  } else {
    preview.pause()
  }
}
const observer = new IntersectionObserver(([entry]) => {
  previewVisible = entry.isIntersecting
  syncPreview()
}, {threshold: 0.15})
observer.observe(preview)
reducedMotion.addEventListener('change', syncPreview)
document.addEventListener('visibilitychange', syncPreview)
for (const tile of tiles) {
  tile.onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || !viewer.showModal) return
    event.preventDefault()
    const source = tile.querySelector('img')
    image.hidden = !source
    player.hidden = Boolean(source)
    if (source) {
      image.alt = source.alt
      image.src = tile.href
    } else {
      player.src = preview.currentSrc || tile.href
    }
    viewer.showModal()
    syncPreview()
    if (!source) player.play().catch(() => {})
  }
}
viewer.onclick = event => {
  if (event.target === viewer || event.target === image || event.target.closest('button')) viewer.close()
}
viewer.onclose = () => {
  image.removeAttribute('src')
  player.pause()
  player.removeAttribute('src')
  player.load()
  syncPreview()
}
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
const project = order.elements.project
project.addEventListener('input', () => {
  project.setCustomValidity(project.value.trim() ? '' : 'Расскажите о проекте')
})
