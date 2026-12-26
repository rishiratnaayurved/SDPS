const menuButton = document.querySelector('.menu-toggle')
const mainNavigation = document.querySelector('.main-nav')

if (menuButton && mainNavigation) {
  const closeNavigation = () => {
    mainNavigation.classList.remove('is-open')
    menuButton.setAttribute('aria-expanded', 'false')
  }

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') !== 'true'
    mainNavigation.classList.toggle('is-open', isOpen)
    menuButton.setAttribute('aria-expanded', String(isOpen))
  })

  mainNavigation.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement) closeNavigation()
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeNavigation()
  })
}
