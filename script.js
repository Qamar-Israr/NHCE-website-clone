const box=document.querySelector('.hover');
setInterval(() =>{
    box.classList.toggle('active');
},1000);


const backToTop = document.querySelector('#backtotop');

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});