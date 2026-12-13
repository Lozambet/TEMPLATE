const button = document.getElementById('theme-switch')
const html = document.documentElement
const titolo = document.getElementById('titolo')
const title = document.querySelector('title')

title.textContent=('title', titolo.textContent)
console.log(titolo.textContent)

button.addEventListener('click', ()=>{
    html.setAttribute('theme', html.getAttribute('theme')==='light' ? 'dark':'light')
})