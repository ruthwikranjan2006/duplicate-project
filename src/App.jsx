import { useEffect, useMemo, useState } from 'react'

const products = [
  { id: 1, name: 'The Sunday Throw', detail: 'Home · Organic cotton', price: 88, category: 'Home', badge: 'Bestseller', image: 'photo-1600210492486-724fe5c67fb0' },
  { id: 2, name: 'Everyday Ceramic Mug', detail: 'Kitchen · Hand-finished stoneware', price: 28, category: 'Kitchen', badge: '', image: 'photo-1514228742587-6b1558fcca3d' },
  { id: 3, name: 'Soft Form Vase', detail: 'Home · Matte ceramic', price: 54, category: 'Home', badge: 'Small batch', image: 'photo-1578500494198-246f612d3b3d' },
  { id: 4, name: 'The Market Tote', detail: 'Everyday · Recycled canvas', price: 42, category: 'Everyday', badge: '', image: 'photo-1544816155-12df9643f363' },
  { id: 5, name: 'Slow Morning Candle', detail: 'Wellbeing · Plant-based wax', price: 36, category: 'Wellbeing', badge: 'Made locally', image: 'photo-1603006905003-be475563bc59' },
  { id: 6, name: 'Linen Table Runner', detail: 'Kitchen · European flax linen', price: 64, category: 'Kitchen', badge: '', image: 'photo-1600210492486-724fe5c67fb0' },
  { id: 7, name: 'Gathering Bowl', detail: 'Kitchen · Hand-thrown stoneware', price: 48, category: 'Kitchen', badge: 'Bestseller', image: 'photo-1610701596007-11502861dcfa' },
  { id: 8, name: 'A Little Catchall', detail: 'Everyday · Solid oak', price: 32, category: 'Everyday', badge: '', image: 'photo-1603199506016-b9a594b593c0' },
]
const categories = ['Shop everything', 'Home', 'Kitchen', 'Everyday', 'Wellbeing']
const imageUrl = (id, width = 720) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`
const money = (amount) => `$${amount.toFixed(2)}`

function Icon({ name, className = 'h-5 w-5' }) {
  const common = { className, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  if (name === 'search') return <svg {...common}><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
  if (name === 'bag') return <svg {...common}><path d="M5 8h14l1 12H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></svg>
  if (name === 'close') return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>
  if (name === 'arrow') return <svg {...common}><path d="M5 12h14M13 5l7 7-7 7" /></svg>
  return <svg {...common}><path d="M12 5v14M5 12h14" /></svg>
}

function ProductCard({ product, onAdd }) {
  return (
    <article className="group min-w-0">
      <div className="relative aspect-[4/4.7] overflow-hidden bg-[#e8e7e1]">
        <img className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.035]" src={imageUrl(product.image)} alt={product.name} loading="lazy" />
        {product.badge && <span className="absolute left-3 top-3 bg-paper px-2.5 py-1.5 text-[9px] uppercase tracking-[.12em]">{product.badge}</span>}
        <button onClick={() => onAdd(product)} className="absolute bottom-3 left-3 right-3 translate-y-2 bg-white/95 py-3 text-[10px] uppercase tracking-[.12em] opacity-0 transition hover:bg-white focus:translate-y-0 focus:opacity-100 group-hover:translate-y-0 group-hover:opacity-100">Add to bag&nbsp; +</button>
      </div>
      <div className="flex items-start justify-between gap-2 pt-3">
        <div><h3 className="text-xs font-medium">{product.name}</h3><p className="mt-1 text-[10px] text-muted">{product.detail}</p></div>
        <span className="whitespace-nowrap text-xs">{money(product.price)}</span>
      </div>
    </article>
  )
}

function App() {
  const [category, setCategory] = useState('Shop everything')
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('formFieldCart') || '[]') } catch { return [] }
  })
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  useEffect(() => { localStorage.setItem('formFieldCart', JSON.stringify(cart)) }, [cart])
  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(''), 2300)
    return () => window.clearTimeout(timer)
  }, [toast])
  useEffect(() => {
    document.body.style.overflow = cartOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [cartOpen])

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = category === 'Shop everything' || product.category === category
    const matchesSearch = `${product.name} ${product.detail} ${product.category}`.toLowerCase().includes(query.trim().toLowerCase())
    return matchesCategory && matchesSearch
  }), [category, query])
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const subtotal = cart.reduce((total, item) => total + (products.find((product) => product.id === item.id)?.price || 0) * item.quantity, 0)

  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id)
      return existing ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { id: product.id, quantity: 1 }]
    })
    setToast(`${product.name} added to your bag`)
  }
  function updateQuantity(id, amount) {
    setCart((current) => current.map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0))
  }
  function chooseCategory(nextCategory) {
    setCategory(nextCategory)
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="bg-forest px-4 py-2.5 text-center text-[9px] uppercase tracking-[.14em] text-white sm:text-[10px]">Complimentary shipping on orders over $100 <span className="px-1">·</span> Thoughtfully made, always</div>
      <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-line bg-paper px-[5%] md:h-[82px] md:px-[6.2%]">
        <a href="#home" className="font-serif text-[24px] font-semibold tracking-[-1.2px] md:text-[27px]">form <span className="text-forest">&</span> field</a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          <button onClick={() => chooseCategory('Shop everything')} className="text-xs hover:text-forest">Shop all</button>
          <button onClick={() => chooseCategory('Home')} className="text-xs hover:text-forest">Home</button>
          <button onClick={() => chooseCategory('Everyday')} className="text-xs hover:text-forest">Everyday</button>
          <a href="#story" className="text-xs hover:text-forest">Our approach</a>
        </nav>
        <div className="flex items-center gap-4 md:gap-5">
          <button onClick={() => { setSearchOpen((open) => !open); if (!searchOpen) setTimeout(() => document.getElementById('product-search')?.focus(), 0); else setQuery('') }} aria-label="Search products" className="hover:text-forest"><Icon name="search" /></button>
          <button onClick={() => setCartOpen(true)} className="flex items-center gap-2 text-xs" aria-label={`Open bag, ${cartCount} items`}><span className="hidden sm:inline">Bag</span><span className="grid h-[21px] w-[21px] place-items-center rounded-full bg-forest text-[10px] text-white">{cartCount}</span></button>
        </div>
      </header>

      <main id="home">
        <section className="mx-auto grid max-w-[1600px] items-center gap-8 px-[5%] py-9 md:grid-cols-[.9fr_1.1fr] md:gap-[6%] md:px-[6.2%] md:py-[42px] md:pb-[72px]">
          <div className="order-2 md:order-1"><span className="text-[10px] font-bold uppercase tracking-[.17em] text-forest">A slower kind of shopping</span><h1 className="mt-4 font-serif text-[clamp(48px,7vw,72px)] leading-[1.06] tracking-[-2px]">Good things,<br />made for living.</h1><p className="mt-5 max-w-[390px] text-[13px] leading-[1.9] text-muted md:text-sm">Everyday pieces with a little more thought behind them. Considered materials, timeless shapes, and the kind of quality you feel.</p><a href="#shop" className="mt-6 inline-flex items-center gap-3 bg-forest px-6 py-4 text-[10px] tracking-wide text-white transition hover:bg-[#293e30]">Explore the collection <Icon name="arrow" className="h-4 w-4" /></a><p className="mt-7 text-[9px] uppercase tracking-[.13em] text-muted md:mt-10">Made with intention · chosen to last</p></div>
          <div className="relative order-1 h-[88vw] max-h-[590px] min-h-[300px] overflow-hidden bg-[#d8d6ca] md:order-2 md:h-[min(590px,52vw)]"><img className="h-full w-full object-cover" src={imageUrl('photo-1600210492486-724fe5c67fb0', 1400)} alt="Warm, sunlit living room with considered natural furnishings" /><span className="absolute bottom-5 left-5 bg-paper px-4 py-3 text-[10px]">The art of feeling at home</span></div>
        </section>

        <section className="flex flex-wrap justify-center gap-2 border-t border-line px-[5%] py-6 md:gap-3 md:px-[6.2%] md:pb-[62px]">
          {categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`rounded-full border px-4 py-2.5 text-[10px] transition md:px-5 md:text-[11px] ${category === item ? 'border-forest bg-forest text-white' : 'border-[#d8d9d0] hover:border-forest hover:text-forest'}`}>{item}</button>)}
        </section>

        <section id="shop" className="mx-auto max-w-[1600px] scroll-mt-24 px-[5%] pb-16 md:px-[6.2%] md:pb-[88px]">
          <div className="mb-6 flex items-end justify-between"><div><span className="text-[10px] uppercase tracking-[.17em] text-forest">The considered edit</span><h2 className="mt-2 font-serif text-[32px] tracking-[-.7px] md:text-[37px]">Made to be kept.</h2></div><button onClick={() => { setCategory('Shop everything'); setQuery('') }} className="border-b border-[#b9bdb3] pb-1 text-[10px] hover:text-forest md:text-[11px]">View all pieces&nbsp; ↗</button></div>
          {searchOpen && <div className="mb-6 flex items-center gap-3 border-b border-[#aeb1a8] py-2"><Icon name="search" className="h-4 w-4 text-muted" /><input id="product-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the collection" className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-muted" /><button onClick={() => { setSearchOpen(false); setQuery('') }} className="text-xs text-muted">Close</button></div>}
          {visibleProducts.length ? <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 md:grid-cols-4 md:gap-x-[22px] md:gap-y-10">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={addToCart} />)}</div> : <p className="py-10 text-sm text-muted">No pieces found. Try another search or category.</p>}
        </section>

        <section id="story" className="mx-[5%] mb-16 grid bg-[#e9e9df] md:mx-[6.2%] md:mb-[88px] md:min-h-[380px] md:grid-cols-2">
          <div className="flex flex-col justify-center px-[9%] py-11 md:px-[12%] md:py-16"><span className="text-[10px] uppercase tracking-[.17em] text-forest">Less, but better</span><h2 className="mt-3 font-serif text-[34px] leading-tight md:text-[39px]">Buy fewer things.<br />Choose them well.</h2><p className="mt-4 max-w-[370px] text-xs leading-[1.9] text-muted">We believe the things you live with should earn their place. So we look for honest materials, thoughtful makers, and designs that feel just as right years from now.</p><a href="#values" className="mt-5 w-fit border-b border-[#b9bdb3] pb-1 text-[11px]">What we believe&nbsp; ↗</a></div>
          <img className="h-[62vw] w-full object-cover md:h-full md:max-h-[440px]" src={imageUrl('photo-1616486338812-3dadae4b4ace', 1100)} alt="Thoughtfully styled home with natural textures and warm light" loading="lazy" />
        </section>

        <section id="values" className="grid gap-7 border-y border-line px-[5%] py-9 text-center md:grid-cols-3 md:gap-5 md:px-[6.2%]">
          {[['Made with care', 'Responsible materials, considered at every step.'], ['Built for everyday', 'Useful, beautiful objects that work a little harder.'], ['Here to help', 'Real people, ready when you need us.']].map(([title, detail]) => <div key={title}><h3 className="font-serif text-lg">{title}</h3><p className="mt-2 text-[10px] text-muted">{detail}</p></div>)}
        </section>

        <section className="px-5 py-16 text-center md:py-20"><span className="text-[10px] uppercase tracking-[.17em] text-forest">A note from us</span><h2 className="mt-3 font-serif text-[31px] md:text-4xl">Good things in your inbox.</h2><p className="mt-3 text-xs text-muted">New finds, thoughtful reads, and 10% off your first order.</p><form onSubmit={(event) => { event.preventDefault(); if (email.trim()) { setSubscribed(true); setEmail('') } }} className="mx-auto mt-6 flex max-w-[410px] border-b border-[#aeb1a8]"><label htmlFor="newsletter-email" className="sr-only">Email address</label><input id="newsletter-email" type="email" required value={email} onChange={(event) => { setEmail(event.target.value); setSubscribed(false) }} placeholder="Your email address" className="min-w-0 flex-1 bg-transparent px-1 py-3 text-xs outline-none" /><button className="text-[10px] font-bold">{subscribed ? 'THANK YOU ✓' : 'SIGN ME UP  ↗'}</button></form></section>
      </main>

      <footer className="flex flex-col items-start gap-4 bg-[#26372c] px-[5%] py-9 text-white md:flex-row md:items-center md:justify-between md:px-[6.2%]"><a href="#home" className="font-serif text-2xl font-semibold tracking-[-1px]">form <span className="text-[#9db09e]">&</span> field</a><p className="text-[10px] text-[#c1c9c1]">Thoughtful things, beautifully made. &nbsp; © {new Date().getFullYear()} Form & Field</p></footer>

      <div onClick={() => setCartOpen(false)} className={`fixed inset-0 z-30 bg-black/40 transition-opacity ${cartOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`} aria-hidden="true" />
      <aside role="dialog" aria-modal="true" aria-label="Shopping bag" className={`fixed right-0 top-0 z-40 flex h-dvh w-full max-w-[430px] flex-col bg-paper p-6 transition-transform duration-300 ${cartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between border-b border-line pb-5"><h2 className="font-serif text-2xl">Your bag <span className="text-sm">{cartCount ? `(${cartCount})` : ''}</span></h2><button onClick={() => setCartOpen(false)} aria-label="Close shopping bag"><Icon name="close" /></button></div>
        <div className="flex-1 overflow-y-auto">{cart.length ? cart.map((item) => { const product = products.find((entry) => entry.id === item.id); if (!product) return null; return <article key={item.id} className="grid grid-cols-[74px_1fr_auto] items-center gap-3 border-b border-line py-4"><img src={imageUrl(product.image, 200)} alt="" className="h-[82px] w-[74px] object-cover" /><div><h3 className="text-xs font-medium">{product.name}</h3><p className="mt-1 text-[11px]">{money(product.price)}</p><div className="mt-2 flex items-center gap-3"><button onClick={() => updateQuantity(item.id, -1)} aria-label={`Decrease ${product.name} quantity`}>−</button><span className="text-xs">{item.quantity}</span><button onClick={() => updateQuantity(item.id, 1)} aria-label={`Increase ${product.name} quantity`}>+</button></div></div><button onClick={() => setCart((current) => current.filter((entry) => entry.id !== item.id))} className="text-[10px] text-muted underline">Remove</button></article> }) : <p className="mt-16 text-center text-sm text-muted">Your bag is taking a little breathing room.</p>}</div>
        <div className="border-t border-line pt-4"><div className="flex justify-between text-sm"><span>Subtotal</span><strong>{money(subtotal)}</strong></div><p className="mt-2 text-[10px] text-muted">Shipping and taxes calculated at checkout.</p><button onClick={() => setToast(cart.length ? 'Demo checkout — connect a payment provider to accept orders.' : 'Your bag is empty')} className="mt-4 w-full bg-forest py-4 text-[10px] uppercase tracking-wider text-white hover:bg-[#293e30]">Continue to checkout&nbsp; ↗</button></div>
      </aside>
      <div role="status" aria-live="polite" className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 bg-ink px-5 py-3 text-[11px] text-white transition ${toast ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}>{toast}</div>
    </div>
  )
}

export default App
