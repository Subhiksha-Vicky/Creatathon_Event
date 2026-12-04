const EVENTS = [
 {id:"e1",title:"Neon Pulse — DJ Takeover",category:"Music",kind:"DJ NIGHT",date:"20 Dec 2026",place:"The Warehouse Arena",city:"Chennai",price:899,art:"linear-gradient(135deg,#7a267a,#25143f)",word:"NEON",icon:"♫",badge:"TRENDING"},
 {id:"e2",title:"Indie Waves Live",category:"Music",kind:"LIVE CONCERT",date:"22 Dec 2026",place:"Open Air Grounds",city:"Coimbatore",price:1299,art:"linear-gradient(135deg,#bd456f,#39204e)",word:"WAVES",icon:"♪",badge:"POPULAR"},
 {id:"e3",title:"Sunburn Afterdark",category:"Music",kind:"EDM FESTIVAL",date:"28 Dec 2026",place:"Beachside Festival Park",city:"Goa",price:1799,art:"linear-gradient(135deg,#d64c8e,#5630a0)",word:"AFTER",icon:"✳",badge:"LIMITED"},
 {id:"e4",title:"India T20 Night Match",category:"Sports",kind:"CRICKET",date:"27 Dec 2026",place:"City International Stadium",city:"Chennai",price:750,art:"linear-gradient(135deg,#16775d,#173c47)",word:"T20",icon:"🏏",badge:"FAN FAVOURITE"},
 {id:"e5",title:"Champions Football Clash",category:"Sports",kind:"FOOTBALL",date:"29 Dec 2026",place:"National Sports Arena",city:"Bengaluru",price:650,art:"linear-gradient(135deg,#246b55,#172e40)",word:"MATCH",icon:"⚽",badge:"BIG MATCH"},
 {id:"e6",title:"Racing Weekend — Grand Prix",category:"Sports",kind:"MOTORSPORT",date:"03 Jan 2027",place:"Race Circuit",city:"Hyderabad",price:1499,art:"linear-gradient(135deg,#a34a37,#39232b)",word:"RACE",icon:"🏁",badge:"NEW"},
 {id:"e7",title:"The Laugh Riot",category:"Stage",kind:"STAND-UP COMEDY",date:"21 Dec 2026",place:"The Comedy Room",city:"Chennai",price:499,art:"linear-gradient(135deg,#ad6b2e,#4c2d3b)",word:"HA HA",icon:"☺",badge:"SELLING FAST"},
 {id:"e8",title:"The Last Curtain",category:"Stage",kind:"THEATRE",date:"26 Dec 2026",place:"Grand Playhouse",city:"Coimbatore",price:799,art:"linear-gradient(135deg,#485c91,#272044)",word:"ACT I",icon:"✧",badge:"EDITOR'S PICK"},
 {id:"e9",title:"Midnight Movie Premiere",category:"Stage",kind:"MOVIE PREMIERE",date:"30 Dec 2026",place:"Luxe Cinemas",city:"Chennai",price:350,art:"linear-gradient(135deg,#4c567e,#26203b)",word:"PREMIERE",icon:"▣",badge:"JUST ADDED"},
 {id:"e10",title:"Flavours of the World",category:"Culture",kind:"FOOD FESTIVAL",date:"02 Jan 2027",place:"Riverside Grounds",city:"Coimbatore",price:399,art:"linear-gradient(135deg,#b46a3e,#49303a)",word:"TASTE",icon:"✺",badge:"FAMILY PICK"},
 {id:"e11",title:"Canvas & Culture Expo",category:"Culture",kind:"ART EXHIBITION",date:"04 Jan 2027",place:"Modern Art Hall",city:"Chennai",price:299,art:"linear-gradient(135deg,#9b5a9d,#35305b)",word:"CREATE",icon:"✿",badge:"EXPLORE"},
 {id:"e12",title:"Build Your Future Workshop",category:"Culture",kind:"WORKSHOP",date:"06 Jan 2027",place:"Innovation Hub",city:"Bengaluru",price:599,art:"linear-gradient(135deg,#347b8c,#26364e)",word:"IDEAS",icon:"✧",badge:"LEARN"},
 {id:"e13",title:"Arena Esports Championship",category:"Gaming",kind:"ESPORTS",date:"09 Jan 2027",place:"Digital Arena",city:"Chennai",price:499,art:"linear-gradient(135deg,#3e50a5,#512c78)",word:"LEVEL UP",icon:"⌘",badge:"GAMER PICK"},
 {id:"e14",title:"Campus Fest — Unplugged",category:"Culture",kind:"COLLEGE FEST",date:"11 Jan 2027",place:"University Grounds",city:"Pollachi",price:249,art:"linear-gradient(135deg,#b15a79,#44315f)",word:"CAMPUS",icon:"✳",badge:"STUDENT PICK"},
 {id:"e15",title:"Motivation Live: Next Chapter",category:"Stage",kind:"LIVE TALK",date:"13 Jan 2027",place:"Convention Centre",city:"Coimbatore",price:699,art:"linear-gradient(135deg,#3c7880,#272b50)",word:"RISE",icon:"↑",badge:"INSPIRING"}
];
// Sample event metadata used by this front-end demo. Confirm actual event details with organizers before publishing.
EVENTS.forEach((event, index) => {
 event.time = ["7:00 PM","6:30 PM","5:00 PM","7:30 PM","6:00 PM"][index % 5];
 event.duration = ["3 hours","2.5 hours","4 hours","2 hours"][index % 4];
 event.language = event.category === "Music" ? "English / Hindi" : "English / Tamil";
 event.age = event.kind.includes("MOVIE") ? "As per movie certification" : "All ages; minors with an adult";
 event.entry = "Carry a valid photo ID and your booking confirmation";
 event.cancellation = "Demo policy: cancellation terms depend on the event organizer";
 event.mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(event.place + ", " + event.city);
});
const tiers=[{id:"regular",name:"Regular",multiplier:1,desc:"Great value · Standard entry"},{id:"premium",name:"Premium",multiplier:1.65,desc:"Better view · Priority lane"},{id:"vip",name:"VIP",multiplier:2.5,desc:"Exclusive access · Lounge perks",tag:"MOST LOVED"},{id:"vvip",name:"VVIP",multiplier:3.5,desc:"Elite zone · Premium experience"}];
const money=n=>"₹"+Number(n).toLocaleString("en-IN");
function safe(text){return String(text).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function getEvent(id){return EVENTS.find(e=>e.id===id);}
function renderEvents(filter="All",query=""){
 const grid=document.getElementById("eventsGrid");if(!grid)return;
 const matches=EVENTS.filter(e=>(filter==="All"||e.category===filter)&&`${e.title} ${e.kind} ${e.city} ${e.place}`.toLowerCase().includes(query.toLowerCase()));
 grid.innerHTML=matches.map(e=>`<article class="event-card"><div class="event-art" style="background:${e.art}"><span class="event-badge">${e.badge}</span><strong class="art-word">${e.word}</strong><span class="art-icon">${e.icon}</span></div><div class="event-info"><span class="event-category">${e.kind} / ${e.category.toUpperCase()}</span><h3>${e.title}</h3><div class="event-meta"><span>◷ ${e.date} · ${e.time}</span><span>⌖ ${e.place}, ${e.city}</span></div><div class="event-bottom"><span class="event-price">From <b>${money(e.price)}</b></span><button class="book-small" data-book="${e.id}">Book now ↗</button></div></div></article>`).join("");
 document.getElementById("emptyState").hidden=matches.length>0;
 grid.querySelectorAll("[data-book]").forEach(b=>b.addEventListener("click",()=>{sessionStorage.setItem("bmsSelectedEvent",b.dataset.book);location.href="booking.html";}));
}
if(document.getElementById("eventsGrid")){
 let current="All";renderEvents();
 document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{
  current=b.dataset.filter;document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("selected",x.dataset.filter===current));
  renderEvents(current,document.getElementById("eventSearch").value);
  document.getElementById("events").scrollIntoView({behavior:"smooth"});
 }));
 document.getElementById("eventSearch").addEventListener("input",e=>renderEvents(current,e.target.value));
 document.getElementById("searchFocus").addEventListener("click",()=>{document.getElementById("eventSearch").focus();document.getElementById("events").scrollIntoView({behavior:"smooth"});});
 const user=JSON.parse(localStorage.getItem("bmsUser")||"null");
 if(user){document.getElementById("accountLabel").textContent=user.name.split(" ")[0];document.querySelector(".avatar").textContent=user.name.charAt(0).toUpperCase();}
}
const loginForm=document.getElementById("loginForm");
if(loginForm)loginForm.addEventListener("submit",e=>{
 e.preventDefault();const name=document.getElementById("loginName").value.trim(),email=document.getElementById("loginEmail").value.trim();
 if(name.length<2){return;}
 localStorage.setItem("bmsUser",JSON.stringify({name,email}));
 location.href=sessionStorage.getItem("bmsSelectedEvent")?"booking.html":"index.html";
});
let chosenEvent=null,quantity=1,tier="regular",discount=0,coupon="";
function initBooking(){
 const id=sessionStorage.getItem("bmsSelectedEvent");chosenEvent=getEvent(id);
 if(!chosenEvent){document.querySelector(".booking-page").innerHTML='<h2>No event selected.</h2><a class="btn btn-primary" href="index.html">Browse events</a>';return;}
 document.getElementById("selectedEvent").innerHTML=`<div class="selected-art" style="background:${chosenEvent.art}">${chosenEvent.icon}</div><div class="selected-event-copy"><span class="eyebrow">${chosenEvent.kind}</span><h3>${safe(chosenEvent.title)}</h3><p>◷ ${safe(chosenEvent.date)} · ${safe(chosenEvent.time)}</p><p>⌖ <b>${safe(chosenEvent.place)}</b>, ${safe(chosenEvent.city)}</p><a class="venue-map-link" href="${chosenEvent.mapUrl}" target="_blank" rel="noopener">View venue on map ↗</a><div class="event-detail-chips"><span>Duration: ${safe(chosenEvent.duration)}</span><span>Language: ${safe(chosenEvent.language)}</span><span>Age: ${safe(chosenEvent.age)}</span></div></div>`;
 const options=document.getElementById("ticketOptions");
 options.innerHTML=tiers.map(t=>`<button type="button" class="ticket-option ${t.id===tier?"selected":""}" data-tier="${t.id}">${t.tag?`<span class="tier-tag">${t.tag}</span>`:""}<span class="tier-name">${t.name}</span><strong class="tier-price">${money(Math.round(chosenEvent.price*t.multiplier))}</strong><small>${t.desc}</small></button>`).join("");
 options.querySelectorAll("[data-tier]").forEach(b=>b.addEventListener("click",()=>{tier=b.dataset.tier;options.querySelectorAll(".ticket-option").forEach(x=>x.classList.toggle("selected",x.dataset.tier===tier));if(document.getElementById("couponCode").value.trim())applyCoupon();else updateSummary();}));
 document.getElementById("qtyMinus").addEventListener("click",()=>{quantity=Math.max(1,quantity-1);if(document.getElementById("couponCode").value.trim())applyCoupon();else updateSummary();});
 document.getElementById("qtyPlus").addEventListener("click",()=>{quantity=Math.min(10,quantity+1);if(document.getElementById("couponCode").value.trim())applyCoupon();else updateSummary();});
 document.getElementById("applyCoupon").addEventListener("click",applyCoupon);
 document.getElementById("confirmBooking").addEventListener("click",confirmBooking);
 updateSummary();
}
function currentUnit(){return Math.round(chosenEvent.price*tiers.find(t=>t.id===tier).multiplier);}
function applyCoupon(){
 const input=document.getElementById("couponCode"),msg=document.getElementById("couponMessage"),code=input.value.trim().toUpperCase();
 const subtotal=currentUnit()*quantity;
 if(code==="SHOWTIME10"){discount=subtotal>=500?10:0;coupon=discount?code:"";msg.textContent=discount?"✓ 10% discount applied!":"Minimum order value ₹500 required.";}
 else if(code==="CREW15"){discount=quantity>=3?15:0;coupon=discount?code:"";msg.textContent=discount?"✓ 15% group discount applied!":"Add at least 3 tickets to use CREW15.";}
 else{discount=0;coupon="";msg.textContent="That code isn't valid. Try SHOWTIME10 or CREW15.";}
 updateSummary();
}
function updateSummary(){
 document.getElementById("quantity").textContent=quantity;
 const subtotal=currentUnit()*quantity, savings=Math.round(subtotal*discount/100),total=subtotal-savings;
 const fee=Math.round(subtotal*0.025);
 document.getElementById("summaryLines").innerHTML=`<div class="summary-line"><span>${tiers.find(t=>t.id===tier).name} × ${quantity}</span><b>${money(subtotal)}</b></div><div class="summary-line"><span>Convenience fee (2.5%)</span><b>${money(fee)}</b></div>${discount?`<div class="summary-line"><span>Discount (${discount}%)</span><b style="color:#8de0b4">− ${money(savings)}</b></div>`:""}`;
 document.getElementById("grandTotal").textContent=money(total+fee);
}
function confirmBooking(){
 const user=JSON.parse(localStorage.getItem("bmsUser")||"null");
 if(!user){alert("Please sign in before confirming your demo booking.");location.href="login.html";return;}
 const phone=document.getElementById("bookingPhone").value.trim();
 if(!phone || !document.getElementById("bookingTerms").checked){alert("Enter your phone number and accept the booking terms.");return;}
 const subtotal=currentUnit()*quantity,savings=Math.round(subtotal*discount/100),fee=Math.round(subtotal*0.025);
 const booking={id:"BMS"+Date.now().toString().slice(-8),name:user.name,email:user.email,phone,event:chosenEvent.title,kind:chosenEvent.kind,date:chosenEvent.date,time:chosenEvent.time,place:chosenEvent.place,city:chosenEvent.city,mapUrl:chosenEvent.mapUrl,duration:chosenEvent.duration,language:chosenEvent.language,age:chosenEvent.age,tier:tiers.find(t=>t.id===tier).name,quantity,subtotal,savings,fee,coupon,total:subtotal-savings+fee};
 sessionStorage.setItem("bmsConfirmedBooking",JSON.stringify(booking));location.href="confirmation.html";
}
if(document.getElementById("ticketOptions"))initBooking();
const ticket=document.getElementById("digitalTicket");
if(ticket){
 const b=JSON.parse(sessionStorage.getItem("bmsConfirmedBooking")||"null");
 if(!b){ticket.innerHTML='<div class="ticket-top"><h2>No demo booking found</h2><p>Please select an event first.</p></div>'; }
 else ticket.innerHTML=`<div class="ticket-top"><small>BOOKMYSHOWCASE / DIGITAL PASS</small><h2>${safe(b.event)}</h2><p>${safe(b.kind)} · ${safe(b.date)} · ${safe(b.time)}</p><p><b>${safe(b.place)}, ${safe(b.city)}</b></p><a href="${b.mapUrl}" target="_blank" rel="noopener">Open venue map ↗</a></div><div class="ticket-data"><div><span>BOOKING ID</span><b>${safe(b.id)}</b></div><div><span>BOOKED BY</span><b>${safe(b.name)}</b></div><div><span>CONTACT</span><b>${safe(b.email)} · ${safe(b.phone)}</b></div><div><span>EVENT DURATION</span><b>${safe(b.duration)}</b></div><div><span>TICKET TYPE</span><b>${safe(b.tier)}</b></div><div><span>QUANTITY</span><b>${b.quantity} ticket(s)</b></div><div><span>CONVENIENCE FEE</span><b>${money(b.fee)}</b></div>${b.coupon?`<div><span>OFFER USED</span><b>${safe(b.coupon)} · −${money(b.savings)}</b></div>`:""}</div><div class="ticket-total"><span>TOTAL (DEMO)</span><b>${money(b.total)}</b></div><p class="ticket-policy">Entry: carry a valid photo ID. Age restriction: ${safe(b.age)}. Demo booking only; no real payment or ticket inventory is processed.</p><div class="barcode">▥ ▥ ▥ ▥ ▥ ▥ ▥ ▥ ▥ ▥</div>`;
}
