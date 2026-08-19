import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';

const money=n=>new Intl.NumberFormat('ar-SY').format(n)+' ل.س';
const initialStores=[
 {id:1,name:'متجر الأناقة',category:'ملابس وإكسسوارات',icon:'👔',status:'نشط',products:12},
 {id:2,name:'بيت الأحذية',category:'أحذية',icon:'👟',status:'نشط',products:9},
 {id:3,name:'موبايل مصياف',category:'إلكترونيات',icon:'🎧',status:'مراجعة',products:14}
];
const initialProducts=[
 {id:1,name:'قميص رجالي كلاسيك',store:'متجر الأناقة',price:185000,stock:18,visible:true,icon:'👔'},
 {id:2,name:'حذاء رياضي فاخر',store:'بيت الأحذية',price:320000,stock:7,visible:true,icon:'👟'},
 {id:3,name:'سماعة لاسلكية',store:'موبايل مصياف',price:275000,stock:0,visible:false,icon:'🎧'}
];
const initialOrders=[
 {id:'SQ-104821',customer:'محمد أحمد',total:370000,area:'وسط مصياف',status:'طلب جديد'},
 {id:'SQ-104820',customer:'سارة علي',total:210000,area:'الحي الشرقي',status:'قيد التجهيز'},
 {id:'SQ-104819',customer:'أحمد محمود',total:320000,area:'الحي الغربي',status:'مع المندوب'}
];

function App(){
 const [page,setPage]=useState('home');
 const [stores,setStores]=useState(initialStores);
 const [products,setProducts]=useState(initialProducts);
 const [orders,setOrders]=useState(initialOrders);
 const [toast,setToast]=useState('');
 const notify=m=>{setToast(m);setTimeout(()=>setToast(''),1800)};
 const nav=[
  ['home','⌂','الرئيسية'],['stores','▦','المتاجر'],['products','◇','المنتجات'],
  ['orders','▣','الطلبات'],['delivery','⌁','التوصيل'],['settings','⚙','الإعدادات'],['support','🎧','الدعم']
 ];
 const titles={home:'لوحة التحكم',stores:'المتاجر',products:'المنتجات',orders:'الطلبات',delivery:'التوصيل',settings:'الإعدادات',support:'فريق الدعم'};
 return <div className="app">
  <aside className="sidebar">
   <div className="logo">سُوقي<small>مصياف</small></div>
   <div className="admin">👑 <b>المدير</b><small>إدارة المنصة</small></div>
   {nav.map(([id,icon,label])=><button key={id} className={page===id?'nav active':'nav'} onClick={()=>setPage(id)}><span>{icon}</span>{label}</button>)}
  </aside>
  <main className="main">
   <header><div><small>إدارة منصة سُوقي</small><h1>{titles[page]}</h1></div><div className="avatar">م</div></header>
   {page==='home'&&<Dashboard stores={stores} products={products} orders={orders} go={setPage}/>}
   {page==='stores'&&<Stores stores={stores} setStores={setStores} notify={notify}/>}
   {page==='products'&&<Products products={products} setProducts={setProducts} notify={notify}/>}
   {page==='orders'&&<Orders orders={orders} setOrders={setOrders}/>}
   {page==='delivery'&&<Delivery notify={notify}/>}
   {page==='settings'&&<Settings notify={notify}/>}
   {page==='support'&&<Support notify={notify}/>}
  </main>
  {toast&&<div className="toast">{toast}</div>}
 </div>
}

function Dashboard({stores,products,orders,go}){
 const sales=orders.reduce((a,o)=>a+o.total,0);
 return <section>
  <div className="hero"><div><b>مرحبًا بك في سُوقي</b><p>إدارة المنصة بالكامل من الهاتف.</p></div><button onClick={()=>go('stores')}>إدارة المتاجر</button></div>
  <div className="stats">
   <Stat icon="💰" title="المبيعات" value={money(sales)}/>
   <Stat icon="📦" title="الطلبات" value={orders.length}/>
   <Stat icon="🏪" title="المتاجر" value={stores.length}/>
   <Stat icon="🛍️" title="المنتجات" value={products.length}/>
  </div>
  <div className="grid2">
   <Panel title="آخر الطلبات" action="عرض الكل" onAction={()=>go('orders')}>
    {orders.map(o=><div className="row" key={o.id}><div><b>{o.id}</b><small>{o.customer} · {o.area}</small></div><div><b>{money(o.total)}</b><small className="gold">{o.status}</small></div></div>)}
   </Panel>
   <Panel title="المتاجر" action="إدارة" onAction={()=>go('stores')}>
    {stores.map(s=><div className="row" key={s.id}><div><b>{s.icon} {s.name}</b><small>{s.category}</small></div><span className="badge">{s.status}</span></div>)}
   </Panel>
  </div>
 </section>
}
function Stat({icon,title,value}){return <div className="stat"><span>{icon}</span><small>{title}</small><b>{value}</b></div>}
function Panel({title,action,onAction,children}){return <div className="panel"><div className="panelhead"><b>{title}</b>{action&&<button onClick={onAction}>{action}</button>}</div>{children}</div>}

function Stores({stores,setStores,notify}){
 const add=()=>{setStores([...stores,{id:Date.now(),name:'متجر جديد',category:'تصنيف جديد',icon:'🏪',status:'مراجعة',products:0}]);notify('تمت إضافة متجر')};
 return <section>
  <div className="toolbar"><p>إدارة البائعين والمتاجر.</p><button className="goldbtn" onClick={add}>＋ إضافة متجر</button></div>
  <div className="cards">{stores.map(s=><div className="card" key={s.id}><div className="storeicon">{s.icon}</div><div className="line"><b>{s.name}</b><span className="badge">{s.status}</span></div><small>{s.category}</small><p className="muted">{s.products} منتجات</p><div><button onClick={()=>notify('فتح المتجر')}>فتح المتجر</button><button onClick={()=>notify('تعديل بيانات المتجر')}>تعديل</button></div></div>)}</div>
 </section>
}

function Products({products,setProducts,notify}){
 const toggle=id=>setProducts(products.map(p=>p.id===id?{...p,visible:!p.visible}:p));
 return <section>
  <div className="toolbar"><p>الاسم والسعر والمخزون والظهور.</p><button className="goldbtn" onClick={()=>notify('نموذج إضافة المنتج جاهز')}>＋ إضافة منتج</button></div>
  <div className="productlist">{products.map(p=><div className="product" key={p.id}><div className="pname"><span>{p.icon}</span><div><b>{p.name}</b><small>{p.store}</small></div></div><b>{money(p.price)}</b><span>المخزون: {p.stock}</span><button onClick={()=>toggle(p.id)} className={p.visible?'visible':'hidden'}>{p.visible?'ظاهر':'مخفي'}</button><button onClick={()=>notify('تعديل المنتج')}>تعديل</button></div>)}</div>
 </section>
}

function Orders({orders,setOrders}){
 const update=(id,status)=>setOrders(orders.map(o=>o.id===id?{...o,status}:o));
 return <section><div className="filters"><button className="selected">الكل</button><button>الجديد</button><button>قيد التجهيز</button><button>مع المندوب</button></div>
  {orders.map(o=><div className="order" key={o.id}><div><b>{o.id}</b><p>{o.customer}</p><small>📍 {o.area}</small></div><div className="orderend"><b>{money(o.total)}</b><select value={o.status} onChange={e=>update(o.id,e.target.value)}><option>طلب جديد</option><option>تم التأكيد</option><option>قيد التجهيز</option><option>مع المندوب</option><option>تم التسليم</option><option>ملغي</option></select></div></div>)}
 </section>
}

function Delivery({notify}){return <Panel title="مناطق التوصيل" action="＋ إضافة منطقة" onAction={()=>notify('إضافة منطقة')}><div className="row"><b>وسط مصياف</b><b>{money(10000)}</b></div><div className="row"><b>الحي الشرقي</b><b>{money(15000)}</b></div><div className="row"><b>الحي الغربي</b><b>{money(15000)}</b></div><div className="row"><b>منطقة أخرى</b><b>{money(20000)}</b></div></Panel>}

function Settings({notify}){return <section className="settings">
 <div className="panel"><h3>هوية المنصة</h3><Field label="اسم المنصة" value="سُوقي"/><Field label="المدينة" value="مصياف"/><Field label="اللون الأساسي" value="#171513" type="color"/><Field label="اللون الذهبي" value="#c8a45d" type="color"/><button className="goldbtn" onClick={()=>notify('تم حفظ الإعدادات')}>حفظ</button></div>
 <div className="panel"><h3>التواصل الاجتماعي</h3><Field label="واتساب الدعم" placeholder="رقم واتساب"/><Field label="فيسبوك" placeholder="رابط الحساب"/><Field label="إنستغرام" placeholder="رابط الحساب"/><Field label="تلغرام" placeholder="رابط الحساب"/><button className="goldbtn" onClick={()=>notify('تم حفظ الروابط')}>حفظ</button></div>
 </section>}
function Field({label,value='',type='text',placeholder=''}){return <label className="field">{label}<input type={type} defaultValue={value} placeholder={placeholder}/></label>}
function Support({notify}){return <section><div className="support"><div className="bigicon">🎧</div><h2>فريق الدعم</h2><p>دعم الزبائن والبائعين.</p><div className="supportgrid"><button onClick={()=>notify('المحادثات')}>💬 المحادثات</button><button onClick={()=>notify('تذاكر الدعم')}>🎫 التذاكر</button><button onClick={()=>notify('واتساب الدعم')}>📱 واتساب</button><button onClick={()=>notify('الأسئلة الشائعة')}>❓ الأسئلة الشائعة</button></div></div></section>}

createRoot(document.getElementById('root')).render(<App/>);
