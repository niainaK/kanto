
  new QRCode(document.getElementById("qrcode"), {
    text: "https://mon-site.com",
    width: 150,
    height: 150
  });


// *   aos

AOS.init();

//* navbar
        const togglerBtn = document.getElementById('togglerBtn');
        const navtoggler = document.getElementById('navtoggler');

        console.log('Bouton:', togglerBtn);
        console.log('Menu:', navtoggler);

        if (togglerBtn && navtoggler) {
            togglerBtn.addEventListener('click', function (e) {
                e.preventDefault();
                console.log('Clique détecté!');
                navtoggler.classList.toggle('show');
                console.log('Classe show:', navtoggler.classList.contains('show'));
            });
        }
  