// const navEl = document.querySelector('.nav')
// const hamburgerEl = document.querySelector('.hamburger')


// hamburgerEl.addEventListener('click', () => {
//     navEl.classList.toggle('nav--open');
//     hamburgerEl.classList.toggle('hamburger--open');
// });

// Contact
document.getElementById("formular").addEventListener("submit", function(e){
    e.preventDefault(); 

    const form = new FormData(this);
    console.log("Nume:", form.get("firstname"));
    console.log("Prenume:", form.get("lastname"));
    console.log("Subiect:", form.get("subject"));
});
