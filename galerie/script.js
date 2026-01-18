const themeToggle =document.getElementById('theme-toggle');
const html =document.documentElement;

//2.écouter le clic
themeToggle.addEventListener('click',()=> {
    //Vérifier le thème actuel
    const currentTheme = html.getAttribute('data-theme');

    if(currentTheme==='light') {
        // PASSAGE EN MODE SOMBRE
        html.setAttribute('data-theme','dark');
        //on change le texte pour afficher le soleil
        themeToggle.innerHTML ='Mode Clair';
    }else{
        //PASSAGE EN MODE CLAIR
        html.setAttribute('data-theme', light);
        // on change le texte du bouton pour afficher la lune
        themeToggle.innerHTML = 'Mode Sombre';
    }
});