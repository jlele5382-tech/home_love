// تشغيل الصوت عند الضغط على الصور

const img1 = document.getElementById("img1");
const img2 = document.getElementById("img2");
const img3 = document.getElementById("img3");

const sound = document.getElementById("clickSound");

if(img1){
img1.onclick = function(){
sound.play();
}
}

if(img2){
img2.onclick = function(){
sound.play();
}
}

if(img3){
img3.onclick = function(){
sound.play();
}
}


// تغيير اللغة


let arabic = false;

document.getElementById("langBtn").addEventListener("click", function(){
    arabic = !arabic;
    
    // جميع العناصر التي تحتوي على data-en و data-ar
    const elements = document.querySelectorAll("[data-en][data-ar]");
    
    elements.forEach(el => {
        el.innerText = arabic ? el.getAttribute("data-ar") : el.getAttribute("data-en");
    });
});
