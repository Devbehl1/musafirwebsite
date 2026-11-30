const packageData = {
  paris:{name:"Paris, France",type:"INTERNATIONAL",image:"https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=85",description:"Spend time among beautiful boulevards, iconic architecture, art and relaxed café culture. A lovely choice for couples, families and first-time Europe explorers.",highlights:["Explore the Eiffel Tower and the city’s famous viewpoints","Discover art, architecture and neighbourhood cafés","Optional day trip ideas and shopping time","Customisable hotel, flight and sightseeing options"]},
  dubai:{name:"Dubai, UAE",type:"INTERNATIONAL",image:"https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85",description:"A lively city break with striking skylines, memorable desert landscapes, shopping and family-friendly attractions.",highlights:["See the city’s iconic skyline and waterfront","Optional desert safari experience","Explore shopping, dining and entertainment spots","Customisable stays and sightseeing options"]},
  bali:{name:"Bali, Indonesia",type:"INTERNATIONAL",image:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85",description:"Slow down on a tropical island filled with lush landscapes, temples, beaches and beautiful places to unwind.",highlights:["Explore Ubud’s green landscapes and local culture","Enjoy beach time and coastal viewpoints","Optional temple visits and island experiences","Customisable resort and activity choices"]},
  kashmir:{name:"Kashmir, India",type:"INDIA",image:"https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=85",description:"A refreshing mountain escape with serene lakes, scenic valleys and unforgettable Himalayan views.",highlights:["Enjoy the scenery around Srinagar and Dal Lake","Explore beautiful valley and mountain viewpoints","Optional local experiences and sightseeing","Customisable hotel and transport arrangements"]},
  goa:{name:"Goa, India",type:"INDIA",image:"https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85",description:"A relaxed coastal getaway with sandy beaches, local food, colourful streets and time to simply enjoy the sunshine.",highlights:["Choose from lively or peaceful beach areas","Explore local markets and coastal cafés","Optional heritage and nature experiences","Customisable stay and travel arrangements"]},
  singapore:{name:"Singapore",type:"INTERNATIONAL",image:"https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=85",description:"A compact, exciting city destination known for its modern architecture, gardens, food and easy-to-explore neighbourhoods.",highlights:["Discover Marina Bay and the city skyline","Visit gardens and family-friendly attractions","Explore food spots and shopping districts","Customisable sightseeing and hotel options"]}
};
const modal = document.getElementById("packageModal");
const closeModal = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden","true"); document.body.style.overflow=""; };
function openPackage(id){
  const item=packageData[id]; if(!item)return;
  document.getElementById("modalTitle").textContent=item.name;
  document.getElementById("modalTag").textContent=item.type+" • CUSTOM TRIP";
  document.getElementById("modalPhoto").style.backgroundImage=`url("${item.image}")`;
  document.getElementById("modalDescription").textContent=item.description;
  document.getElementById("modalHighlights").innerHTML=item.highlights.map(x=>`<li>${x}</li>`).join("");
  const msg=`Hello Musafir Gateaways, I am interested in the ${item.name} package. Please share details and a customised quote.`;
  document.getElementById("modalWhatsapp").href="https://wa.me/919724218939?text="+encodeURIComponent(msg);
  modal.classList.add("open"); modal.setAttribute("aria-hidden","false"); document.body.style.overflow="hidden";
}
document.querySelectorAll(".package-card").forEach(card=>card.addEventListener("click",()=>openPackage(card.dataset.id)));
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active")); btn.classList.add("active");
  document.querySelectorAll(".package-card").forEach(card=>{card.style.display=(btn.dataset.filter==="all"||card.dataset.type===btn.dataset.filter)?"":"none";});
}));
document.getElementById("modalClose").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
const menuToggle=document.getElementById("menuToggle"), nav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();

const inquiryMenu=document.querySelector(".inquiry-menu");
const inquiryToggle=document.getElementById("inquiryToggle");
const inquiryDropdown=document.getElementById("inquiryDropdown");

inquiryToggle.addEventListener("click",e=>{
  e.stopPropagation();
  const open=inquiryMenu.classList.toggle("open");
  inquiryToggle.setAttribute("aria-expanded",String(open));
});
inquiryDropdown.querySelectorAll("a").forEach(link=>{
  link.addEventListener("click",()=>{
    inquiryMenu.classList.remove("open");
    inquiryToggle.setAttribute("aria-expanded","false");
  });
});
document.addEventListener("click",e=>{
  if(!inquiryMenu.contains(e.target)){
    inquiryMenu.classList.remove("open");
    inquiryToggle.setAttribute("aria-expanded","false");
  }
});

const pageLoader=document.getElementById("pageLoader");
window.addEventListener("load",()=>{
  window.setTimeout(()=>{
    pageLoader.classList.add("hidden");
    window.setTimeout(()=>pageLoader.remove(),600);
  },900);
});
