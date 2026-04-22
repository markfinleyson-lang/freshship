const products = [
  {name: "Mango Boost", price: 8, desc: "Sweet tropical mango blend that instantly refreshes your mood and energizes your day.", img: "images/mango.jpg"},
  {name: "Green Detox", price: 10, desc: "Powerful mix of fresh green vegetables designed to cleanse your body and boost natural energy.", img: "images/green.jpg"},
  {name: "Berry Blast", price: 9, desc: "A rich fusion of strawberries, blueberries and raspberries packed with antioxidants.", img: "images/mixberry.jpeg"},
  {name: "Orange Energy", price: 7, desc: "Freshly squeezed oranges loaded with vitamin C to strengthen immunity and refresh your body.", img: "images/orange.avif"},
  {name: "Pineapple Fresh", price: 8, desc: "Naturally sweet pineapple juice with a tropical kick that helps digestion and refreshes you.", img: "images/pineapple.webp"},
  {name: "Watermelon Chill", price: 7, desc: "Cool and hydrating watermelon juice perfect for hot days and instant refreshment.", img: "images/watermelon.jpg"},
  {name: "Apple Boost", price: 9, desc: "Crisp apple juice rich in fiber and nutrients to keep your body fresh and active all day.", img: "images/apple.jpg"}
];

// DISPLAY PRODUCTS
let output = "";
for (let i = 0; i < products.length; i++) {
  output += `
    <div class="col-md-3 mb-4">
      <div class="card" data-bs-toggle="tooltip" title="${products[i].desc}">
        <img src="${products[i].img}" class="card-img-top">
        <div class="card-body">
          <h5>${products[i].name}</h5>
          <p>RM ${products[i].price}</p>
          <button class="btn btn-outline-success" data-bs-toggle="popover"
            data-bs-content="${products[i].desc}">
            Details
          </button>
        </div>
      </div>
    </div>
  `;
}
document.getElementById("productList").innerHTML = output;

// TOOLTIP
document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => {
  new bootstrap.Tooltip(el);
});

// POPOVER
document.querySelectorAll('[data-bs-toggle="popover"]').forEach(el => {
  new bootstrap.Popover(el);
});

// FORM VALIDATION
$("#resellerForm").submit(function(e){
  e.preventDefault();

  let name = $("#name").val();
  let email = $("#email").val();
  let phone = $("#phone").val();
  let agree = $("#agree").is(":checked");

  if(name.length < 3) return alert("Name too short");
  if(!email.includes("@")) return alert("Invalid email");
  if(phone.length < 10) return alert("Invalid phone");
  if(!agree) return alert("Agree first");

  alert("Success!");

  let modal = bootstrap.Modal.getInstance(document.getElementById('contactModal'));
  modal.hide();
});

// SMOOTH SCROLL
$("a.nav-link").click(function(e){
  e.preventDefault();
  let target = $(this).attr("href");
  $('html, body').animate({
    scrollTop: $(target).offset().top - 70
  }, 800);
});