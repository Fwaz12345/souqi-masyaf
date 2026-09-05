import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';

const money=n=>new Intl.NumberFormat('ar-SY').format(Number(n)||0)+' ل.س';

const initialStores=[
 {id:1,name:'متجر الأناقة',category:'ملابس وإكسسوارات',icon:'👔',status:'نشط'},
 {id:2,name:'بيت الأحذية',category:'أحذية',icon:'👟',status:'نشط'},
 {id:3,name:'موبايل مصياف',category:'إلكترونيات',icon:'🎧',status:'مراجعة'}
];

const initialProducts=[
 {id:1,name:'قميص رجالي كلاسيك',storeId:1,price:185000,stock:18,visible:true,icon:'👔'},
 {id:2,name:'حذاء رياضي فاخر',storeId:2,price:320000,stock:7,visible:true,icon:'👟'},
 {id:3,name:'سماعة لاسلكية',storeId:3,price:275000,stock:0,visible:false,icon:'🎧'}
];

const initialOrders=[
 {id:'SQ-104821',customer:'محمد أحمد',total:370000,area:'وسط مصياف',status:'طلب جديد'},
 {id:'SQ-104820',customer:'سارة علي',total:210000,area:'الحي الشرقي',status:'قيد التجهيز'},
 {id:'SQ-104819',customer:'أحمد محمود',total:320000,area:'الحي الغربي',status:'مع المندوب'}
];

function load(key,fallback){
 try{
  const data=localStorage.getItem(key);
  return data?JSON.parse(data):fallback;
 }catch{
  return fallback;
 }
}

function App(){
 const [page,setPage]=useState('home');

 const [stores,setStores]=useState(
  ()=>load('souqi_stores',initialStores)
 );

 const [products,setProducts]=useState(
  ()=>load('souqi_products',initialProducts)
 );

 const [orders,setOrders]=useState(initialOrders);
 const [toast,setToast]=useState('');

 useEffect(()=>{
  localStorage.setItem('souqi_stores',JSON.stringify(stores));
 },[stores]);

 useEffect(()=>{
  localStorage.setItem('souqi_products',JSON.stringify(products));
 },[products]);

 const notify=m=>{
  setToast(m);
  setTimeout(()=>setToast(''),1800);
 };

 const nav=[
  ['home','⌂','الرئيسية'],
  ['stores','▦','المتاجر'],
  ['products','◇','المنتجات'],
  ['orders','▣','الطلبات'],
  ['delivery','⌁','التوصيل'],
  ['settings','⚙','الإعدادات'],
  ['support','🎧','الدعم']
 ];

 const titles={
  home:'لوحة التحكم',
  stores:'المتاجر',
  products:'المنتجات',
  orders:'الطلبات',
  delivery:'التوصيل',
  settings:'الإعدادات',
  support:'فريق الدعم'
 };

 return <div className="app">

  <aside className="sidebar">
   <div className="logo">
    سُوقي
    <small>مصياف</small>
   </div>

   <div className="admin">
    👑 <b>المدير</b>
    <small>إدارة المنصة</small>
   </div>

   {nav.map(([id,icon,label])=>
    <button
     key={id}
     className={page===id?'nav active':'nav'}
     onClick={()=>setPage(id)}
    >
     <span>{icon}</span>{label}
    </button>
   )}
  </aside>

  <main className="main">

   <header>
    <div>
     <small>إدارة منصة سُوقي</small>
     <h1>{titles[page]}</h1>
    </div>
    <div className="avatar">م</div>
   </header>

   {page==='home'&&
    <Dashboard
     stores={stores}
     products={products}
     orders={orders}
     go={setPage}
    />
   }

   {page==='stores'&&
    <Stores
     stores={stores}
     setStores={setStores}
     products={products}
     setProducts={setProducts}
     notify={notify}
    />
   }

   {page==='products'&&
    <Products
     products={products}
     setProducts={setProducts}
     stores={stores}
     notify={notify}
    />
   }

   {page==='orders'&&
    <Orders orders={orders} setOrders={setOrders}/>
   }

   {page==='delivery'&&<Delivery notify={notify}/>}
   {page==='settings'&&<Settings notify={notify}/>}
   {page==='support'&&<Support notify={notify}/>}

  </main>

  {toast&&<div className="toast">{toast}</div>}

 </div>
}


/* =========================
   DASHBOARD
========================= */

function Dashboard({stores,products,orders,go}){
 const sales=orders.reduce((a,o)=>a+o.total,0);

 return <section>

  <div className="hero">
   <div>
    <b>مرحبًا بك في سُوقي</b>
    <p>إدارة المنصة بالكامل من الهاتف.</p>
   </div>

   <button onClick={()=>go('stores')}>
    إدارة المتاجر
   </button>
  </div>

  <div className="stats">
   <Stat icon="💰" title="المبيعات" value={money(sales)}/>
   <Stat icon="📦" title="الطلبات" value={orders.length}/>
   <Stat icon="🏪" title="المتاجر" value={stores.length}/>
   <Stat icon="🛍️" title="المنتجات" value={products.length}/>
  </div>

  <div className="grid2">

   <Panel
    title="آخر الطلبات"
    action="عرض الكل"
    onAction={()=>go('orders')}
   >
    {orders.map(o=>
     <div className="row" key={o.id}>
      <div>
       <b>{o.id}</b>
       <small>{o.customer} · {o.area}</small>
      </div>

      <div>
       <b>{money(o.total)}</b>
       <small className="gold">{o.status}</small>
      </div>
     </div>
    )}
   </Panel>

   <Panel
    title="المتاجر"
    action="إدارة"
    onAction={()=>go('stores')}
   >
    {stores.map(s=>
     <div className="row" key={s.id}>
      <div>
       <b>{s.icon} {s.name}</b>
       <small>{s.category}</small>
      </div>

      <span className="badge">{s.status}</span>
     </div>
    )}
   </Panel>

  </div>

 </section>
}


/* =========================
   STAT
========================= */

function Stat({icon,title,value}){
 return <div className="stat">
  <span>{icon}</span>
  <small>{title}</small>
  <b>{value}</b>
 </div>
}


/* =========================
   PANEL
========================= */

function Panel({title,action,onAction,children}){
 return <div className="panel">

  <div className="panelhead">
   <b>{title}</b>

   {action&&
    <button onClick={onAction}>
     {action}
    </button>
   }
  </div>

  {children}

 </div>
}


/* =========================
   STORES
========================= */

function Stores({
 stores,
 setStores,
 products,
 setProducts,
 notify
}){

 const [modal,setModal]=useState(null);

 const [form,setForm]=useState({
  name:'',
  category:'',
  icon:'🏪',
  status:'مراجعة'
 });

 const openAdd=()=>{
  setForm({
   name:'',
   category:'',
   icon:'🏪',
   status:'مراجعة'
  });

  setModal({type:'add'});
 };

 const openEdit=store=>{
  setForm({
   name:store.name,
   category:store.category,
   icon:store.icon,
   status:store.status
  });

  setModal({
   type:'edit',
   id:store.id
  });
 };

 const save=()=>{
  if(!form.name.trim()){
   notify('اكتب اسم المتجر');
   return;
  }

  if(!form.category.trim()){
   notify('اكتب تصنيف المتجر');
   return;
  }

  if(modal.type==='add'){

   const newStore={
    id:Date.now(),
    name:form.name.trim(),
    category:form.category.trim(),
    icon:form.icon||'🏪',
    status:form.status
   };

   setStores([...stores,newStore]);
   notify('تمت إضافة المتجر بنجاح');

  }else{

   setStores(
    stores.map(s=>
     s.id===modal.id
      ?{...s,...form}
      :s
    )
   );

   notify('تم تعديل المتجر');
  }

  setModal(null);
 };

 const remove=id=>{

  const store=stores.find(s=>s.id===id);

  const count=products.filter(p=>p.storeId===id).length;

  if(count>0){
   notify(`لا يمكن حذف المتجر، لديه ${count} منتجات`);
   return;
  }

  if(!confirm(`حذف متجر "${store?.name}"؟`))return;

  setStores(stores.filter(s=>s.id!==id));

  notify('تم حذف المتجر');
 };

 return <section>

  <div className="toolbar">
   <p>إدارة البائعين والمتاجر.</p>

   <button
    className="goldbtn"
    onClick={openAdd}
   >
    ＋ إضافة متجر
   </button>
  </div>

  <div className="cards">

   {stores.map(s=>{

    const productCount=
     products.filter(p=>p.storeId===s.id).length;

    return <div className="card" key={s.id}>

     <div className="storeicon">
      {s.icon}
     </div>

     <div className="line">
      <b>{s.name}</b>
      <span className="badge">{s.status}</span>
     </div>

     <small>{s.category}</small>

     <p className="muted">
      {productCount} منتجات
     </p>

     <div className="cardactions">

      <button
       onClick={()=>
        notify(`متجر ${s.name}`)
       }
      >
       فتح المتجر
      </button>

      <button
       onClick={()=>openEdit(s)}
      >
       تعديل
      </button>

      <button
       className="danger"
       onClick={()=>remove(s.id)}
      >
       حذف
      </button>

     </div>

    </div>
   })}

  </div>


  {modal&&
   <Modal
    title={
     modal.type==='add'
      ?'إضافة متجر جديد'
      :'تعديل المتجر'
    }
    close={()=>setModal(null)}
   >

    <label className="field">
     اسم المتجر
     <input
      value={form.name}
      onChange={e=>
       setForm({...form,name:e.target.value})
      }
      placeholder="مثال: متجر الأناقة"
     />
    </label>

    <label className="field">
     التصنيف
     <input
      value={form.category}
      onChange={e=>
       setForm({...form,category:e.target.value})
      }
      placeholder="مثال: ملابس"
     />
    </label>

    <label className="field">
     أيقونة المتجر
     <input
      value={form.icon}
      onChange={e=>
       setForm({...form,icon:e.target.value})
      }
      placeholder="🏪"
     />
    </label>

    <label className="field">
     حالة المتجر
     <select
      value={form.status}
      onChange={e=>
       setForm({...form,status:e.target.value})
      }
     >
      <option>مراجعة</option>
      <option>نشط</option>
      <option>متوقف</option>
     </select>
    </label>

    <button
     className="goldbtn full"
     onClick={save}
    >
     💾 حفظ المتجر
    </button>

   </Modal>
  }

 </section>
}


/* =========================
   PRODUCTS
========================= */

function Products({
 products,
 setProducts,
 stores,
 notify
}){

 const [modal,setModal]=useState(null);

 const [form,setForm]=useState({
  name:'',
  storeId:'',
  price:'',
  stock:'',
  icon:'🛍️',
  visible:true
 });

 const openAdd=()=>{

  setForm({
   name:'',
   storeId:stores[0]?.id||'',
   price:'',
   stock:'',
   icon:'🛍️',
   visible:true
  });

  setModal({type:'add'});
 };

 const openEdit=product=>{

  setForm({
   name:product.name,
   storeId:product.storeId,
   price:product.price,
   stock:product.stock,
   icon:product.icon,
   visible:product.visible
  });

  setModal({
   type:'edit',
   id:product.id
  });
 };

 const save=()=>{

  if(!form.name.trim()){
   notify('اكتب اسم المنتج');
   return;
  }

  if(!form.storeId){
   notify('اختر المتجر');
   return;
  }

  if(form.price===''||Number(form.price)<0){
   notify('أدخل سعرًا صحيحًا');
   return;
  }

  if(form.stock===''||Number(form.stock)<0){
   notify('أدخل كمية صحيحة');
   return;
  }

  const productData={
   name:form.name.trim(),
   storeId:Number(form.storeId),
   price:Number(form.price),
   stock:Number(form.stock),
   icon:form.icon||'🛍️',
   visible:form.visible
  };

  if(modal.type==='add'){

   setProducts([
    ...products,
    {
     id:Date.now(),
     ...productData
    }
   ]);

   notify('تمت إضافة المنتج بنجاح');

  }else{

   setProducts(
    products.map(p=>
     p.id===modal.id
      ?{...p,...productData}
      :p
    )
   );

   notify('تم تعديل المنتج');
  }

  setModal(null);
 };

 const toggle=id=>{

  setProducts(
   products.map(p=>
    p.id===id
     ?{...p,visible:!p.visible}
     :p
  ));

  notify('تم تحديث ظهور المنتج');
 };

 const remove=id=>{

  if(!confirm('هل تريد حذف هذا المنتج؟'))return;

  setProducts(products.filter(p=>p.id!==id));

  notify('تم حذف المنتج');
 };

 const storeName=id=>
  stores.find(s=>s.id===id)?.name||'متجر غير معروف';

 return <section>

  <div className="toolbar">

   <p>
    إدارة الاسم والسعر والمخزون والظهور.
   </p>

   <button
    className="goldbtn"
    onClick={openAdd}
   >
    ＋ إضافة منتج
   </button>

  </div>

  <div className="productlist">

   {products.map(p=>
    <div className="product" key={p.id}>

     <div className="pname">

      <span>{p.icon}</span>

      <div>
       <b>{p.name}</b>
       <small>{storeName(p.storeId)}</small>
      </div>

     </div>

     <b>{money(p.price)}</b>

     <span>
      المخزون: {p.stock}
     </span>

     <button
      onClick={()=>toggle(p.id)}
      className={
       p.visible
        ?'visible'
        :'hidden'
      }
     >
      {p.visible?'ظاهر':'مخفي'}
     </button>

     <button
      onClick={()=>openEdit(p)}
     >
      تعديل
     </button>

     <button
      className="danger"
      onClick={()=>remove(p.id)}
     >
      حذف
     </button>

    </div>
   )}

   {products.length===0&&
    <div className="panel">
     <h3>لا توجد منتجات</h3>
     <p>اضغط «إضافة منتج» لإنشاء أول منتج.</p>
    </div>
   }

  </div>


  {modal&&
   <Modal
    title={
     modal.type==='add'
      ?'إضافة منتج جديد'
      :'تعديل المنتج'
    }
    close={()=>setModal(null)}
   >

    <label className="field">
     اسم المنتج
     <input
      value={form.name}
      onChange={e=>
       setForm({...form,name:e.target.value})
      }
      placeholder="مثال: قميص رجالي"
     />
    </label>

    <label className="field">
     المتجر
     <select
      value={form.storeId}
      onChange={e=>
       setForm({...form,storeId:e.target.value})
      }
     >
      <option value="">اختر المتجر</option>

      {stores.map(s=>
       <option
        key={s.id}
        value={s.id}
       >
        {s.icon} {s.name}
       </option>
      )}

     </select>
    </label>

    <label className="field">
     السعر بالليرة السورية
     <input
      type="number"
      inputMode="numeric"
      value={form.price}
      onChange={e=>
       setForm({...form,price:e.target.value})
      }
      placeholder="185000"
     />
    </label>

    <label className="field">
     الكمية في المخزون
     <input
      type="number"
      inputMode="numeric"
      value={form.stock}
      onChange={e=>
       setForm({...form,stock:e.target.value})
      }
      placeholder="10"
     />
    </label>

    <label className="field">
     أيقونة المنتج
     <input
      value={form.icon}
      onChange={e=>
       setForm({...form,icon:e.target.value})
      }
      placeholder="🛍️"
     />
    </label>

    <label className="check">
     <input
      type="checkbox"
      checked={form.visible}
      onChange={e=>
       setForm({
        ...form,
        visible:e.target.checked
       })
      }
     />
     المنتج ظاهر للعملاء
    </label>

    <button
     className="goldbtn full"
     onClick={save}
    >
     💾 حفظ المنتج
    </button>

   </Modal>
  }

 </section>
}


/* =========================
   MODAL
========================= */

function Modal({title,close,children}){

 return <div className="modalback" onMouseDown={close}>

  <div
   className="modal"
   onMouseDown={e=>e.stopPropagation()}
  >

   <div className="modalhead">
    <h2>{title}</h2>

    <button
     className="close"
     onClick={close}
    >
     ×
    </button>
   </div>

   <div className="modalbody">
    {children}
   </div>

  </div>

 </div>
}


/* =========================
   ORDERS
========================= */

function Orders({orders,setOrders}){

 const update=(id,status)=>
  setOrders(
   orders.map(o=>
    o.id===id
     ?{...o,status}
     :o
  )
 );

 return <section>

  <div className="filters">
   <button className="selected">الكل</button>
   <button>الجديد</button>
   <button>قيد التجهيز</button>
   <button>مع المندوب</button>
  </div>

  {orders.map(o=>
   <div className="order" key={o.id}>

    <div>
     <b>{o.id}</b>
     <p>{o.customer}</p>
     <small>📍 {o.area}</small>
    </div>

    <div className="orderend">
     <b>{money(o.total)}</b>

     <select
      value={o.status}
      onChange={e=>
       update(o.id,e.target.value)
      }
     >
      <option>طلب جديد</option>
      <option>تم التأكيد</option>
      <option>قيد التجهيز</option>
      <option>مع المندوب</option>
      <option>تم التسليم</option>
      <option>ملغي</option>
     </select>

    </div>

   </div>
  )}

 </section>
}


/* =========================
   DELIVERY
========================= */

function Delivery({notify}){

 return <Panel
  title="مناطق التوصيل"
  action="＋ إضافة منطقة"
  onAction={()=>notify('إضافة منطقة')}
 >

  <div className="row">
   <b>وسط مصياف</b>
   <b>{money(10000)}</b>
  </div>

  <div className="row">
   <b>الحي الشرقي</b>
   <b>{money(15000)}</b>
  </div>

  <div className="row">
   <b>الحي الغربي</b>
   <b>{money(15000)}</b>
  </div>

  <div className="row">
   <b>منطقة أخرى</b>
   <b>{money(20000)}</b>
  </div>

 </Panel>
}


/* =========================
   SETTINGS
========================= */

function Settings({notify}){

 return <section className="settings">

  <div className="panel">

   <h3>هوية المنصة</h3>

   <Field label="اسم المنصة" value="سُوقي"/>
   <Field label="المدينة" value="مصياف"/>
   <Field label="اللون الأساسي" value="#171513" type="color"/>
   <Field label="اللون الذهبي" value="#c8a45d" type="color"/>

   <button
    className="goldbtn"
    onClick={()=>notify('تم حفظ الإعدادات')}
   >
    حفظ
   </button>

  </div>

  <div className="panel">

   <h3>التواصل الاجتماعي</h3>

   <Field label="واتساب الدعم" placeholder="رقم واتساب"/>
   <Field label="فيسبوك" placeholder="رابط الحساب"/>
   <Field label="إنستغرام" placeholder="رابط الحساب"/>
   <Field label="تلغرام" placeholder="رابط الحساب"/>

   <button
    className="goldbtn"
    onClick={()=>notify('تم حفظ الروابط')}
   >
    حفظ
   </button>

  </div>

 </section>
}


function Field({
 label,
 value='',
 type='text',
 placeholder=''
}){

 return <label className="field">
  {label}

  <input
   type={type}
   defaultValue={value}
   placeholder={placeholder}
  />

 </label>
}


/* =========================
   SUPPORT
========================= */

function Support({notify}){

 return <section>

  <div className="support">

   <div className="bigicon">🎧</div>

   <h2>فريق الدعم</h2>

   <p>دعم الزبائن والبائعين.</p>

   <div className="supportgrid">

    <button onClick={()=>notify('المحادثات')}>
     💬 المحادثات
    </button>

    <button onClick={()=>notify('تذاكر الدعم')}>
     🎫 التذاكر
    </button>

    <button onClick={()=>notify('واتساب الدعم')}>
     📱 واتساب
    </button>

    <button onClick={()=>notify('الأسئلة الشائعة')}>
     ❓ الأسئلة الشائعة
    </button>

   </div>

  </div>

 </section>
}


createRoot(
 document.getElementById('root')
).render(<App/>);
