function changeLang(lang){

document.body.className="lang-"+lang;

document.querySelectorAll("input, textarea").forEach(el=>{
if(el.dataset[lang]){
el.placeholder=el.dataset[lang];
}
});

document.querySelectorAll("#package option").forEach(opt=>{
if(opt.dataset[lang]){
opt.text=opt.dataset[lang];
}
});

}

document.addEventListener("DOMContentLoaded",()=>{
changeLang("en");
});
let fontSize = 100;

function toggleSettings(){
let panel = document.getElementById("settingsPanel");

if(panel.style.display === "flex"){
panel.style.display = "none";
}else{
panel.style.display = "flex";
}
}

function increaseFont(){
fontSize += 10;
document.body.style.fontSize = fontSize + "%";
}

function decreaseFont(){

if(fontSize > 70){
fontSize -= 10;
}

document.body.style.fontSize = fontSize + "%";
}

function toggleDark(){
document.body.classList.toggle("dark-mode");
}