let onee = document.querySelector(".one");
let twoo = document.querySelector(".two");
let threee = document.querySelector(".three");
let fourr = document.querySelector(".four");
let fivee = document.querySelector(".five");
let sixx = document.querySelector(".six");
let sevenn = document.querySelector(".seven");
let eightt = document.querySelector(".eight");
let ninee = document.querySelector(".nine");
let zeroo = document.querySelector(".zero");
console.log(zeroo);

let h1 = document.querySelector(".h11");


onee.addEventListener("click", () => {
    h1.innerHTML += "1"
});
twoo.addEventListener("click", () => {
    h1.innerHTML += "2"
});
threee.addEventListener("click", () => {
    h1.innerHTML += "3"
});
fourr.addEventListener("click", () => {
    h1.innerHTML += "4"
});
fivee.addEventListener("click", () => {
    h1.innerHTML += "5"
});
sixx.addEventListener("click", () => {
    h1.innerHTML += "6"
});
sevenn.addEventListener("click", () => {
    h1.innerHTML += "7"
});
eightt.addEventListener("click", () => {
    h1.innerHTML += "8"
});
ninee.addEventListener("click", () => {
    h1.innerHTML += "9"
});
zeroo.addEventListener("click", () => {
    h1.innerHTML += "0"
});

let dell = document.querySelector(".del");
console.log(dell);

dell.addEventListener("click", () => {
    h1.innerHTML = h1.innerHTML.slice(0, -1);
});


let plusee = document.querySelector(".pluse");
plusee.addEventListener("click", () => {
    h1.innerHTML += "+"
});

let minuss = document.querySelector(".minus");
minuss.addEventListener("click", () => {
    h1.innerHTML += "-"
});

let eqll = document.querySelector(".eql");
eqll.addEventListener("click", () => {
    h1.innerHTML = eval(h1.innerHTML);
});

let gmm = document.querySelector(".gm");
gmm.addEventListener("click", () => {
    h1.innerHTML += "*";
});

let gyy = document.querySelector(".gy");
gyy.addEventListener("click", () => {
    h1.innerHTML += "/";
});


let resett = document.querySelector(".reset");
resett.addEventListener("click", () => {
    h1.innerHTML = " ";
});

let prc = document.querySelector(".pr");
prc.addEventListener("click", () => {
    h1.innerHTML = eval(h1.innerHTML) / 100;
});
