const products = [
  {id:1,name:"The Everyday Oxford",category:"shirts",type:"Relaxed fit · Cotton blend",price:1499,tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85"},
  {id:2,name:"Linen Ease Shirt",category:"shirts",type:"Lightweight · Linen blend",price:1799,tag:"NEW",image:"https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=900&q=85"},
  {id:3,name:"The Essential Tee",category:"essentials",type:"Everyday staple · Soft cotton",price:799,tag:"",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85"},
  {id:4,name:"Weekend Overshirt",category:"shirts",type:"Structured · Relaxed silhouette",price:1999,tag:"LIMITED",image:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85"},
  {id:5,name:"Classic Knit Polo",category:"essentials",type:"Smart casual · Textured knit",price:1299,tag:"",image:"https://images.unsplash.com/photo-1625910513413-5fc45e7d8c0a?auto=format&fit=crop&w=900&q=85"},
  {id:6,name:"Everyday Trousers",category:"essentials",type:"Straight fit · Easy comfort",price:1899,tag:"NEW",image:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=85"},
  {id:7,name:"Minimal Camp Collar",category:"shirts",type:"Short sleeve · Summer weight",price:1599,tag:"",image:"https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=85"},
  {id:8,name:"Signature Sweatshirt",category:"essentials",type:"Soft fleece · Everyday layer",price:1699,tag:"",image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85"}
];
let cart = [];
const money = n => "₹" + n.toLocaleString("en-IN");
const productCard = p => `<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}<button class="add-button" onclick="addToCart(${p.id})">ADD TO BAG +</button></div><div class="product-info"><div><h3>${p.name}</h3><p>${p.type}</p></div><span class="product-price">${money(p.price)}</span></div></article>`;
document.getElementById("featuredProducts").innerHTML = products.slice(0,4).map(productCard).join("");
function renderProducts(list=products){document.getElementById("allProducts").innerHTML=list.map(productCard).join("")}
renderProducts();
function addToCart(id){const found=cart.find(x=>x.id===id);found?found.qty++:cart.push({id,qty:1});renderCart();showToast("Added to your bag");}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);renderCart()}
function renderCart(){const count=cart.reduce((s,x)=>s+x.qty,0);document.getElementById("cartCount").textContent=count;document.getElementById("drawerCount").textContent=`(${count})`;const el=document.getElementById("cartItems");if(!cart.length){el.innerHTML='<p class="empty-cart">Your bag is currently empty.</p>'}else{el.innerHTML=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-line"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><p>${money(p.price)}</p><div class="qty-controls"><button onclick="changeQty(${p.id},-1)" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button onclick="changeQty(${p.id},1)" aria-label="Increase quantity">+</button></div></div><strong>${money(p.price*x.qty)}</strong></div>`}).join("")}document.getElementById("subtotal").textContent=money(cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0))}
const drawer=document.getElementById("cartDrawer"),overlay=document.getElementById("overlay");
function openCart(){drawer.classList.add("open");overlay.classList.add("open");drawer.setAttribute("aria-hidden","false")}
function closeCart(){drawer.classList.remove("open");overlay.classList.remove("open");drawer.setAttribute("aria-hidden","true")}
document.getElementById("cartToggle").onclick=openCart;document.getElementById("closeCart").onclick=closeCart;overlay.onclick=closeCart;
document.getElementById("menuToggle").onclick=()=>document.getElementById("mainNav").classList.toggle("open");
document.getElementById("categoryFilter").onchange=e=>renderProducts(e.target.value==="all"?products:products.filter(p=>p.category===e.target.value));
const searchPanel=document.getElementById("searchPanel");document.getElementById("searchToggle").onclick=()=>searchPanel.classList.add("open");document.getElementById("closeSearch").onclick=()=>searchPanel.classList.remove("open");
document.getElementById("searchInput").oninput=e=>{const q=e.target.value.toLowerCase();renderProducts(products.filter(p=>(p.name+" "+p.type).toLowerCase().includes(q)));document.getElementById("shop").scrollIntoView({behavior:"smooth"})};
document.getElementById("checkoutButton").onclick=()=>showToast(cart.length?"Checkout demo only — connect a payment provider to accept orders.":"Your bag is empty.");
document.getElementById("newsletterForm").onsubmit=e=>{e.preventDefault();showToast("Thanks for joining Ahmed's World!");e.target.reset()};
document.getElementById("year").textContent=new Date().getFullYear();
let toastTimer;function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2600)}
