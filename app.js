const $=s=>document.querySelector(s);
const modal=$("#modal"), room=$("#room");
$("#year").textContent=new Date().getFullYear();

window.addEventListener("scroll",()=>document.querySelector(".nav").classList.toggle("scrolled",scrollY>30));

const today=new Date().toISOString().slice(0,10);
$("#checkin").min=today; $("#checkout").min=today; $("#fIn").min=today; $("#fOut").min=today;

$("#checkin").addEventListener("change",e=>$("#checkout").min=e.target.value);
$("#fIn").addEventListener("change",e=>$("#fOut").min=e.target.value);

$("#checkBtn").onclick=()=>{
  const a=$("#checkin").value,b=$("#checkout").value;
  if(!a||!b){$("#bookingMsg").textContent="Please select check-in and check-out dates.";return}
  if(b<=a){$("#bookingMsg").textContent="Check-out must be after check-in.";return}
  $("#bookingMsg").textContent="Dates selected. Choose a room below to send your booking request.";
  document.querySelector("#stay").scrollIntoView({behavior:"smooth"});
};

document.querySelectorAll("[data-room]").forEach(btn=>btn.onclick=()=>{
  room.value=btn.dataset.room;
  $("#fIn").value=$("#checkin").value||"";
  $("#fOut").value=$("#checkout").value||"";
  $("#fGuests").value=($("#guests").value||"2 Guests").split(" ")[0];
  modal.classList.add("open"); modal.setAttribute("aria-hidden","false");
});

$("#close").onclick=()=>{modal.classList.remove("open");modal.setAttribute("aria-hidden","true")};
modal.addEventListener("click",e=>{if(e.target===modal)$("#close").click()});

$("#bookingForm").onsubmit=e=>{
  e.preventDefault();
  const data={room:room.value,name:$("#name").value,phone:$("#phone").value,email:$("#email").value,checkin:$("#fIn").value,checkout:$("#fOut").value,guests:$("#fGuests").value};
  if(data.checkout<=data.checkin){$("#formMsg").textContent="Please choose valid dates.";return}
  // V1 fallback: opens WhatsApp with the booking request.
  const text=`Booking Request%0ARoom: ${encodeURIComponent(data.room)}%0AName: ${encodeURIComponent(data.name)}%0APhone: ${encodeURIComponent(data.phone)}%0AEmail: ${encodeURIComponent(data.email)}%0ACheck-in: ${data.checkin}%0ACheck-out: ${data.checkout}%0AGuests: ${encodeURIComponent(data.guests)}`;
  $("#formMsg").innerHTML=`Request ready. <a target="_blank" rel="noopener" href="https://wa.me/919124557701?text=${text}">Open WhatsApp →</a>`;
};
