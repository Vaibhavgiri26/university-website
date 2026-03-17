var navLinks = document.getElementById("navLinks");
var menuBtn = document.getElementById("menuBtn");
var closeBtn = document.getElementById("closeBtn");

menuBtn.addEventListener("click", function(){
    navLinks.style.right = "0";
});

closeBtn.addEventListener("click", function(){
    navLinks.style.right = "-200px";
});