const input = document.getElementById('inputText');
const button = document.getElementById('buttonText');


button.addEventListener('click', ()=>{
const text = input.value;
    if(text !==''){
        localStorage.setItem('text', text);
    }
})