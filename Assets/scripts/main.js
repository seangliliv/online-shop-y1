

// go to top of the page 
const toTop = document.querySelector(".to-top");

window.addEventListener("scroll", () => {
  if(window.pageYOffset > 100){
    toTop.classList.add("active");
  }else {
    toTop.classList.remove("active");
  }
})


// swiper for slider 
var swiper = new Swiper(".mySwiper", {
  slidesPerView: 4,
  spaceBetween: 3,
  // freeMode: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  // when winow width is >= 600px
  breakpoints: {
    480: {
      slidesPerView: 5,
    },
    // 550: {
    //   slidesPerView: 6,
    // },
    768: {
      slidesPerView: 7,
    },
    880: {
      slidesPerView: 8,
    },
    1200: {
      slidesPerView: 11,
    },

  }

});

// show/hide menu bar

function toggleDisplayMenu() {
  let menuItem = document.getElementById("header3__container");
  if (menuItem.style.display === "none") {
    menuItem.style.display = "block";

  } else {
    menuItem.style.display = "none";
  }
}

// show/hide categories items
function categoryItem() {
  let categItem = document.getElementById("categories-item-header");
  if (categItem.style.display === "none") {
    categItem.style.display = "block";

  } else {
    categItem.style.display = "none";
  }
}

// zoom products
var magnifying_area = document.getElementsById("magnifying_area");
var magnifying_img = document.getElementById("magnifying_img");

magnifying_area.addEventListener("mousemove", function(event){
  clientX = event.clientX - magnifying_area.offsetLeft
  clientY = event.clientY - magnifying_area.offsetTop

  mWidth = magnifying_area.offsetWidth
  mHeight = magnifying_area.offsetHeight

  clientX = clientX / mWidth * 100
  clientY = clientY / mHeight * 100

  magnifying_img.style.transform = 'translate(-'+clientX+'%, -'+clientY+'%) scale(2)'

});

magnifying_area.addEventListener("mouseleave", function(){
  magnifying_img.style.transform = 'translate(-50%, -50%) scale(1)'
})



