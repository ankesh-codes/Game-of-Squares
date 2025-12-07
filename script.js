// ========= Square 1 =========

const s1 = document.getElementById("sq1");

s1.addEventListener("mouseenter", ()=>{
    let r = Math.floor((Math.random())*100)
    s1.innerHTML = `<h1>${r}</h1>`
});

s1.addEventListener("mouseleave", ()=>{
    s1.innerHTML = "<h1>1</h1>";
});


// ========= Square 2 =========

const s2 = document.getElementById("sq2");
let clr = "red";

s2.addEventListener("mouseenter", ()=>{
    if (clr == "red") {
        s2.style.backgroundColor = "red";
        clr = "blue";
    }
    else if(clr == "blue"){
        s2.style.backgroundColor = "blue";
        clr = "green"
    }
    else {
        s2.style.backgroundColor = "green";
        clr = "red";
    }
});

s2.addEventListener("mouseleave", () => {
    s2.style.backgroundColor = "";
});


// ========= Square 3 =========

const s3 = document.getElementById("sq3");

s3.addEventListener("mouseenter", () => {
    let a = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);
    let c = Math.floor(Math.random()*256);
    s3.style.backgroundColor = `rgb(${a}, ${b}, ${c})`;
})

s3.addEventListener("mouseleave", () => {
    s3.style.backgroundColor = ""
})

// ========= Square 4 =========

const s4 = document.getElementById("sq4");

s4.addEventListener("click", ()=>{
    let a = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);
    let c = Math.floor(Math.random()*256);
    s1.style.backgroundColor = `rgb(${a}, 255, ${b})`;
    s2.style.backgroundColor = `rgb(255, ${b}, ${a})`;
    s3.style.backgroundColor = `rgb(${b}, ${c}, ${a})`;
});

s4.addEventListener("mouseleave", ()=>{
    s1.style.backgroundColor = "";
    s2.style.backgroundColor = "";
    s3.style.backgroundColor = "";
});