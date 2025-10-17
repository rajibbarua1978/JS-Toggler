let darkModeBtn = document.querySelector('.darkModeBtn')
let body = document.querySelector('body')
let heading = document.querySelector('section h2')

darkModeBtn.addEventListener('click', ()=>{
   body.classList.toggle('dark')


   if(body.classList.contains('dark')){
      heading.innerHTML = "Dark Mode"
   }else{
      heading.innerHTML = "Light Mode"
   }
})


window.addEventListener('mousemove', (e)=>{
   console.log(e)
})