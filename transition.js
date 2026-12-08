// WAIT FOR 2.8 SECONDS

setTimeout(function() {

    // FADE OUT TRANSITION PAGE
    document.body.classList.add("page-exit");

    // REDIRECT TO HOMEPAGE
    setTimeout(function() {

        window.location.replace("index.html");

    }, 300);

}, 2800);