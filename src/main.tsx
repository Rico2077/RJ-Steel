import {useState,useLayoutEffect,FormEvent} from 'react'
import {createRoot} from 'react-dom/client'
import {HashRouter,Link,Routes,Route,useLocation,useParams,Navigate} from 'react-router-dom'
import {MotionConfig,motion} from 'framer-motion'
import {ArrowLeft,ArrowUpLeft,ArrowDown,Menu,X,PhoneCall,Headset,Factory,ChefHat,Award,MapPin,CalendarDays,ChevronLeft} from 'lucide-react'
import {products,photo,contact,specs} from './data'
import '@fontsource-variable/vazirmatn'
import './style.css'

const links=[['/','صفحه اصلی'],['/#products','محصولات'],['/#about','درباره کارخانه'],['/#services','خدمات'],['/#contact','تماس با ما']]
const quote='/request'
function Brand(){
 return <Link to="/" className="brand"><strong dir="ltr">SJ</strong>استیل جعفری</Link>
}
function Header(){
 const [open,toggle]=useState(false)
 const loc=useLocation()
 return <header onKeyDown={e=>e.key==='Escape'&&toggle(false)}>
 <div className="wrap flex items-center justify-between" onClick={e=>{if((e.target as Element).closest('a'))toggle(false)}}>
 <Brand/><nav className={open?'show':''}>{links.map(([url,label])=><Link className={loc.pathname+loc.hash===url?'current':''} to={url} key={url}>{label}</Link>)}</nav>
 <Link className="btn" to={quote}><PhoneCall size={17}/>دریافت مشاوره</Link>
 <button className="hamb" aria-label="منو" aria-expanded={open} onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button></div></header>
}
function Hero(){
 return <section className="hero">
 <img src={photo('hero')} alt="فر ریلی استیل جعفری در حال پخت پیتزا"/>
 <div className="wrap relative">
 <motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.55}}>
 <div className="label">ماشین‌سازی استیل جعفری</div>
 <h1>مهندسی کیفیت<span>،</span><br/>برای آشپزخانه‌های حرفه‌ای</h1>
 <p>طراحی و تولید تخصصی تجهیزات فست‌فود، رستوران و آشپزخانه‌های صنعتی با بیش از ۱۵ سال تجربه.</p>
 <div className="flex gap-3"><Link to="/#products" className="btn">مشاهده محصولات <ArrowLeft size={19}/></Link><Link to={quote} className="btn outlineBtn">دریافت مشاوره تخصصی</Link></div>
 </motion.div></div>
 <div className="wrap heroFoot flex justify-between">
 <Link to="/#services" aria-label="ادامه صفحه"><ArrowDown size={20}/></Link>
 <Link to="/product/oven" className="flex items-center gap-3">فر ریلی پیتزا SJ <ArrowUpLeft size={17}/></Link></div>
 </section>
}
const features=[
 [Award,'بیش از ۱۵ سال تجربه','در طراحی و تولید تجهیزات'],
 [Factory,'خرید مستقیم از کارخانه','بدون واسطه، با قیمت مناسب'],
 [ChefHat,'تست دستگاه پیش از خرید','امکان تست پخت حضوری'],
 [Headset,'پشتیبانی پس از فروش','همراه شما پس از خرید']
] as const
function Catalog(){
 const [filter,set]=useState('')
 return <>
 <div id="services"><div className="wrap grid grid-cols-2 lg:grid-cols-4">{features.map(([Icon,title,sub])=><div key={title}><Icon size={38} strokeWidth={1.55}/><div><b>{title}</b><small>{sub}</small></div></div>)}</div></div>
 <section className="wrap blockSpace" id="products">
 <div className="flex flex-wrap justify-between items-end gap-5 mb-9"><div><div className="label">کاتالوگ تجهیزات</div><h2>محصولات استیل جعفری</h2></div>
 <div className="filters">{['',...products.map(p=>p.category)].map(c=><button key={c} aria-pressed={filter===c} onClick={()=>set(c)}>{c||'همه'}</button>)}</div></div>
 <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-4">{products.filter(p=>!filter||p.category===filter).map(p=>
 <Link key={p.id} className="card" to={'/product/'+p.id}>
 <div className="overflow-hidden"><img loading="lazy" src={photo(p.id)} alt={p.name}/></div>
 <h3>{p.name}</h3><p>{p.desc}</p><Price n={p.price}/><b className="more">مشاهده مشخصات <ArrowLeft size={18}/></b>
 </Link>)}</div></section></>
}
function Price({n}:{n:number}){return <div className="price">{n.toLocaleString('fa-IR')} <small>تومان</small></div>}
function Home(){
 return <><Hero/><Catalog/>
 <section id="about" className="dark grid md:grid-cols-2 items-center">
 <img loading="lazy" className="object-cover object-left w-full h-full min-h-72" src={photo('hero')} alt="جزئیات بدنه و نوار نقاله فر ریلی"/>
 <div className="p-[6vw]"><div className="label">درباره کارخانه</div><h2>از خط تولید تا آشپزخانه شما</h2>
 <p>مجموعه ماشین‌سازی استیل جعفری با بیش از ۱۵ سال سابقه در زمینه طراحی و تولید تجهیزات صنعتی، آماده ارائه محصولات و مشاوره تخصصی به فعالان صنعت رستوران و فست‌فود است.</p>
 <p>تولید مستقیم، کیفیت ساخت و پشتیبانی پس از فروش از اصول کاری مجموعه ماست.</p>
 <Link className="btn" to="/request/invoice">درخواست پیش‌فاکتور <ArrowLeft/></Link></div></section>
 <section className="wrap blockSpace flex items-center justify-between flex-wrap gap-6"><div>
 <h2>قبل از خرید، کیفیت را از نزدیک تجربه کنید.</h2><p>برای بازدید از خط تولید و تست پخت حضوری با ما هماهنگ کنید.</p><Address/></div>
 <Link className="btn" to="/request/visit"><CalendarDays size={20}/>هماهنگی بازدید</Link></section></>
}
function Address(){return <div className="flex items-center gap-2"><MapPin color="#c52229" size={20}/>{contact.address}</div>}
function Detail(){
 const {id}=useParams()
 const p=products.find(item=>item.id===id)
 const [image,set]=useState(id!)
 if(!p)return <Navigate replace to="/#products"/>
 return <section className="wrap blockSpace">
 <Link className="flex gap-2 mb-7 text-sm" to="/#products">محصولات <ChevronLeft size={18}/>{p.name}</Link>
 <div className="grid md:grid-cols-2 gap-10">
 <div><img className="w-full aspect-square object-cover object-left" src={photo(image)} alt={p.name}/>
 {id==='oven'&&<div className="flex gap-3 mt-3">{['oven','hero'].map((key,i)=><button key={key} aria-pressed={image===key} className="border-2 aria-pressed:border-red-700" onClick={()=>set(key)}><img className="size-20 object-cover object-left" src={photo(key)} alt={i?'تست پخت':'نمای دستگاه'}/></button>)}</div>}</div>
 <div><div className="label">{p.category}</div><h1>{p.name}</h1><p>{p.desc}</p><Price n={p.price}/><small>قیمت نمونه</small>
 <Link className="btn my-6" to={'/request/invoice?product='+id}>درخواست پیش‌فاکتور <ArrowLeft/></Link>
 {id==='oven'?<><h3>مشخصات فنی و شرایط خرید</h3><table className="w-full">{specs.map(([k,v])=> <tbody key={k}><tr><th>{k}</th><td>{v}</td></tr></tbody>)}</table></>:<p>برای دریافت مشخصات فنی و انتخاب مدل متناسب با آشپزخانه خود، <Link className="text-red-700" to={quote+'?product='+id}>مشاوره بگیرید.</Link></p>}</div></div></section>
}
function Request(){
 const {kind}=useParams()
 const title=kind==='invoice'?'درخواست پیش‌فاکتور':kind==='visit'?'هماهنگی بازدید':'دریافت مشاوره تخصصی'
 const selected=new URLSearchParams(useLocation().search).get('product')
 const [message,set]=useState('')
 function submit(e:FormEvent<HTMLFormElement>){
 e.preventDefault()
 const values=new FormData(e.currentTarget)
 const phone=String(values.get('phone')).replace(/[۰-۹٠-٩]/g,d=>String(d.charCodeAt(0)%16)).replace(/[ -]/g,'')
 if(String(values.get('fullname')).trim().length<3)return set('نام و نام خانوادگی را کامل وارد کنید.')
 if(!/^(0|\\+98)[1-9][0-9]{9}$/.test(phone))return set('شماره تماس را با پیش‌شماره وارد کنید (۱۱ رقم با صفر ابتدایی).')
 set('ثبت آزمایشی انجام شد. اطلاعات شما ارسال یا ذخیره نشد.')
 }
 return <section className="wrap blockSpace max-w-3xl"><div className="label">استیل جعفری</div><h1>{title}</h1>
 <p>این فرم آزمایشی است. اطلاعات شما ارسال یا ذخیره نمی‌شود.</p>
 <form onSubmit={submit} onChange={()=>set('')} className="grid sm:grid-cols-2 gap-5">
 <label>نام و نام خانوادگی<input name="fullname" autoComplete="name" required/></label>
 <label>شماره تماس<input name="phone" type="tel" dir="ltr" autoComplete="tel" required/></label>
 <label>نوع کسب‌وکار<select required defaultValue=""><option disabled value="">انتخاب کنید</option>{['فست‌فود','رستوران','آشپزخانه صنعتی','سایر'].map(x=><option key={x}>{x}</option>)}</select></label>
 <label>محصول موردنظر<select defaultValue={selected||''} required><option disabled value="">انتخاب کنید</option>{products.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}{kind!=='invoice'&&<option>هنوز انتخاب نکرده‌ام</option>}</select></label>
 <label className="sm:col-span-2">توضیحات (اختیاری)<textarea rows={4}/></label>
 <button className="btn">ثبت آزمایشی <ArrowLeft/></button>
 <strong role="status">{message}</strong></form></section>
}
function Footer(){
 return <footer id="contact" className="dark"><div className="wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
 <div><Brand/><p>ماشین‌سازی استیل جعفری</p></div>
 <div><b>دسترسی سریع</b>{links.slice(0,4).map(([url,t])=><Link key={url} to={url}>{t}</Link>)}<Link to="/request/invoice">درخواست پیش‌فاکتور</Link></div>
 <div><b>دسته‌بندی محصولات</b>{products.map(p=><Link key={p.id} to={'/product/'+p.id}>{p.category}</Link>)}</div>
 <div><b>تماس با ما</b><Address/>{contact.phone&&<a href={'tel:'+contact.phone}>{contact.phone}</a>}{contact.whatsapp&&<a href={'https://wa.me/'+contact.whatsapp}>واتساپ</a>}<Link to={quote}>دریافت مشاوره</Link></div></div></footer>
}
function App(){
 const loc=useLocation()
 useLayoutEffect(()=>{
 const section=document.getElementById(loc.hash.slice(1))
 if(section)section.scrollIntoView()
 else window.scrollTo(0,0)
 document.title=(document.querySelector('h1')?.textContent||'تجهیزات آشپزخانه صنعتی')+' | ماشین‌سازی استیل جعفری'
 },[loc])
 return <><Header/><main><Routes><Route path="/" element={<Home/>}/><Route path="/product/:id" element={<Detail key={loc.pathname}/>}/><Route path="/request/:kind?" element={<Request key={loc.key}/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></main><Footer/></>
}
createRoot(document.getElementById('root')!).render(<MotionConfig reducedMotion="user"><HashRouter><App/></HashRouter></MotionConfig>)
