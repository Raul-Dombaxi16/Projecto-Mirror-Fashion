const form=document.querySelector("#search-form");

form.addEventListener("submit",()=>{
    function validaBusca() {
        if (document.querySelector('#home-search-input').value == ''){
            alert('Não podia ter deixado em branco a busca!');
            return false;
        }
    }

    validaBusca();
});

let p=document.querySelector("#copyright");
    p.textContent= new Date().getFullYear()

let img=document.querySelectorAll("#home .home-hero > .hero-img");

let cont=img.length;
let i=0;
let preview=document.querySelector("#voltar");
let next=document.querySelector("#ir");

let count = img.length;

preview.addEventListener("click", () => {

    img[i].classList.remove("ative");

    i--;

    if (i < 0) {
        i = count - 1;
    }

    img[i].classList.add("ative");
});


next.addEventListener("click", () => {

    img[i].classList.remove("ative");

    i++;

    if (i >= count) {
        i = 0;
    }

    img[i].classList.add("ative");
});