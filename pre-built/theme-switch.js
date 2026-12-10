const button = document.getElementById('theme-switch')
const html = document.documentElement

button.addEventListener('click', ()=>{
    html.setAttribute('data-theme', html.getAttribute('data-theme')==='light' ? 'dark':'light')
})