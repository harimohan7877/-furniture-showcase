const products=[
{name:'Aurelia Velvet Sofa',brand:'LuxeNest',mrp:89999,price:59999,rating:4.6,discount:33,img:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800'},
{name:'Nordic Oak Bed',brand:'MaisonCraft',mrp:74999,price:52999,rating:4.4,discount:29,img:'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800'},
{name:'Imperial Dining Set',brand:'UrbanHeir',mrp:65999,price:44999,rating:4.5,discount:31,img:'https://images.unsplash.com/photo-1615873968403-89e068629265?w=800'},
{name:'Sculpt Lounge Chair',brand:'Aether',mrp:32999,price:21999,rating:4.3,discount:33,img:'https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b?w=800'}
];
function renderCards(id){const el=document.getElementById(id);if(!el)return;el.innerHTML=products.map(p=>`<div class='card'><img src='${p.img}' alt='${p.name}'><p>${p.brand}</p><h4>${p.name}</h4><p>★ ${p.rating} (120 reviews)</p><div class='price'><span class='old'>₹${p.mrp.toLocaleString()}</span><span class='new'>₹${p.price.toLocaleString()}</span><span class='badge'>${p.discount}% OFF</span></div><div style='display:flex;gap:8px;margin-top:10px'><button class='btn primary'>Add to Cart</button><button class='btn secondary'>♡</button></div></div>`).join('')}
renderCards('featured');renderCards('listing');renderCards('similar');
