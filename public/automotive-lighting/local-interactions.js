(() => {
  const prefix = '/automotive-lighting/'

  const setCartCount = (count) => {
    document.querySelectorAll('.cart-button span, .cart-head b').forEach((node) => {
      node.textContent = String(count).padStart(2, '0')
    })
  }

  const openCart = () => {
    document.querySelector('.cart-overlay')?.classList.add('open')
    document.querySelector('.cart-drawer')?.classList.add('open')
  }

  const closeCart = () => {
    document.querySelector('.cart-overlay')?.classList.remove('open')
    document.querySelector('.cart-drawer')?.classList.remove('open')
  }

  document.addEventListener('DOMContentLoaded', () => {
    let cartCount = 0
    const menu = document.querySelector('.menu-button')
    const nav = document.querySelector('.nav-links')
    const search = document.querySelector('.icon-button')
    const cart = document.querySelector('.cart-button')
    const close = document.querySelector('.cart-head button')
    const overlay = document.querySelector('.cart-overlay')

    menu?.addEventListener('click', () => {
      const isOpen = nav?.classList.toggle('open')
      menu.setAttribute('aria-expanded', String(Boolean(isOpen)))
    })

    search?.addEventListener('click', (event) => {
      event.preventDefault()
      window.location.assign(`${prefix}shop/`)
    })

    cart?.addEventListener('click', openCart)
    close?.addEventListener('click', closeCart)
    overlay?.addEventListener('click', closeCart)

    document.querySelectorAll('.product-buy button, .product-image > button').forEach((button) => {
      button.addEventListener('click', (event) => {
        event.preventDefault()
        cartCount += 1
        setCartCount(cartCount)
        openCart()
      })
    })

    const fitmentButton = document.querySelector('.select-row button')
    const fitmentResult = document.querySelector('.fitment-result')
    fitmentButton?.addEventListener('click', (event) => {
      event.preventDefault()
      if (fitmentResult) {
        fitmentResult.textContent = 'FITMENT REQUEST SAVED — BROWSE COMPATIBLE LIGHTING.'
        fitmentResult.classList.add('show')
      }
    })

    const newsletterButton = document.querySelector('.newsletter button')
    newsletterButton?.addEventListener('click', (event) => {
      event.preventDefault()
      const input = document.querySelector('.newsletter input')
      if (input?.value.trim()) {
        newsletterButton.textContent = 'YOU’RE IN ✓'
        newsletterButton.setAttribute('aria-label', 'Newsletter subscription saved')
      }
    })
  })
})()
