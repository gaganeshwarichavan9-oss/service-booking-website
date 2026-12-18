const SERVICES = [
  {
    "service_id": "SERVICE-0001",
    "name": "Sample A",
    "duration_min": 84,
    "price": 306,
    "available_slot": "11:00"
  },
  {
    "service_id": "SERVICE-0002",
    "name": "Sample B",
    "duration_min": 16,
    "price": 374,
    "available_slot": "11:00"
  },
  {
    "service_id": "SERVICE-0003",
    "name": "Sample C",
    "duration_min": 19,
    "price": 375,
    "available_slot": "09:00"
  },
  {
    "service_id": "SERVICE-0004",
    "name": "Sample B",
    "duration_min": 73,
    "price": 117,
    "available_slot": "15:30"
  },
  {
    "service_id": "SERVICE-0005",
    "name": "Sample C",
    "duration_min": 29,
    "price": 290,
    "available_slot": "11:00"
  },
  {
    "service_id": "SERVICE-0006",
    "name": "Sample C",
    "duration_min": 51,
    "price": 125,
    "available_slot": "11:00"
  },
  {
    "service_id": "SERVICE-0007",
    "name": "Sample C",
    "duration_min": 78,
    "price": 321,
    "available_slot": "11:00"
  },
  {
    "service_id": "SERVICE-0008",
    "name": "Sample C",
    "duration_min": 61,
    "price": 246,
    "available_slot": "11:00"
  },
  {
    "service_id": "SERVICE-0009",
    "name": "Sample A",
    "duration_min": 81,
    "price": 101,
    "available_slot": "11:00"
  },
  {
    "service_id": "SERVICE-0010",
    "name": "Sample B",
    "duration_min": 54,
    "price": 185,
    "available_slot": "15:30"
  },
  {
    "service_id": "SERVICE-0011",
    "name": "Sample C",
    "duration_min": 22,
    "price": 166,
    "available_slot": "15:30"
  },
  {
    "service_id": "SERVICE-0012",
    "name": "Sample C",
    "duration_min": 24,
    "price": 400,
    "available_slot": "11:00"
  },
  {
    "service_id": "SERVICE-0013",
    "name": "Sample C",
    "duration_min": 85,
    "price": 433,
    "available_slot": "09:00"
  },
  {
    "service_id": "SERVICE-0014",
    "name": "Sample B",
    "duration_min": 73,
    "price": 132,
    "available_slot": "11:00"
  },
  {
    "service_id": "SERVICE-0015",
    "name": "Sample C",
    "duration_min": 65,
    "price": 233,
    "available_slot": "09:00"
  },
  {
    "service_id": "SERVICE-0016",
    "name": "Sample C",
    "duration_min": 41,
    "price": 122,
    "available_slot": "15:30"
  },
  {
    "service_id": "SERVICE-0017",
    "name": "Sample C",
    "duration_min": 74,
    "price": 138,
    "available_slot": "11:00"
  },
  {
    "service_id": "SERVICE-0018",
    "name": "Sample A",
    "duration_min": 18,
    "price": 401,
    "available_slot": "15:30"
  },
  {
    "service_id": "SERVICE-0019",
    "name": "Sample B",
    "duration_min": 66,
    "price": 81,
    "available_slot": "15:30"
  },
  {
    "service_id": "SERVICE-0020",
    "name": "Sample A",
    "duration_min": 58,
    "price": 174,
    "available_slot": "15:30"
  },
  {
    "service_id": "SERVICE-0021",
    "name": "Sample C",
    "duration_min": 70,
    "price": 342,
    "available_slot": "15:30"
  },
  {
    "service_id": "SERVICE-0022",
    "name": "Sample A",
    "duration_min": 33,
    "price": 380,
    "available_slot": "11:00"
  },
  {
    "service_id": "SERVICE-0023",
    "name": "Sample B",
    "duration_min": 25,
    "price": 281,
    "available_slot": "09:00"
  },
  {
    "service_id": "SERVICE-0024",
    "name": "Sample A",
    "duration_min": 45,
    "price": 207,
    "available_slot": "15:30"
  }
];

const list = document.querySelector("#service-list");
const search = document.querySelector("#search");
const slotFilter = document.querySelector("#slot-filter");
const count = document.querySelector("#service-count");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#booking-dialog");
const dialogMessage = document.querySelector("#dialog-message");

function isValidService(service) {
  return Boolean(
    service &&
    typeof service.service_id === "string" && service.service_id.trim() &&
    typeof service.name === "string" && service.name.trim() &&
    Number.isFinite(Number(service.duration_min)) && Number(service.duration_min) > 0 &&
    Number.isFinite(Number(service.price)) && Number(service.price) >= 0 &&
    typeof service.available_slot === "string" && /^([01]\\d|2[0-3]):[0-5]\\d$/.test(service.available_slot)
  );
}

function renderServices(items) {
  list.replaceChildren();
  items.forEach(service => {
    const article = document.createElement("article");
    article.className = "service-card";
    const top = document.createElement("div");
    top.className = "card-top";
    const tag = document.createElement("span");
    tag.className = "service-tag";
    tag.textContent = "Available";
    const id = document.createElement("span");
    id.className = "service-id";
    id.textContent = service.service_id;
    top.append(tag,id);
    const title = document.createElement("h3");
    title.textContent = service.name;
    const details = document.createElement("dl");
    details.className = "details";
    [["Duration", `${service.duration_min} min`],["Price", `₹${service.price}`],["Available slot",service.available_slot]].forEach(([label,value])=>{
      const wrap=document.createElement("div"); wrap.className="detail";
      const dt=document.createElement("dt"); dt.textContent=label;
      const dd=document.createElement("dd"); dd.textContent=value;
      wrap.append(dt,dd); details.append(wrap);
    });
    const button=document.createElement("button");
    button.className="book-button"; button.type="button";
    button.textContent="Select service";
    button.setAttribute("aria-label",`Select ${service.name}, ${service.service_id}`);
    button.addEventListener("click",()=>{
      dialogMessage.textContent=`You selected ${service.name} (${service.service_id}) at ${service.available_slot}.`;
      dialog.showModal();
    });
    article.append(top,title,details,button); list.append(article);
  });
  count.textContent = `${items.length} of ${SERVICES.length} services shown`;
  emptyState.hidden = items.length !== 0;
}

function applyFilters() {
  const term=search.value.trim().toLowerCase();
  const slot=slotFilter.value;
  const filtered=SERVICES.filter(s=>isValidService(s) &&
    (`${s.name} ${s.service_id}`).toLowerCase().includes(term) &&
    (!slot || s.available_slot===slot));
  renderServices(filtered);
}

search.addEventListener("input",applyFilters);
slotFilter.addEventListener("change",applyFilters);
document.querySelector("#close-dialog").addEventListener("click",()=>dialog.close());
document.querySelector("#confirm-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",event=>{if(event.target===dialog) dialog.close();});

const validServices=SERVICES.filter(isValidService);
if(validServices.length!==SERVICES.length){
  count.textContent="Some records are invalid and were not displayed.";
}
renderServices(validServices);
