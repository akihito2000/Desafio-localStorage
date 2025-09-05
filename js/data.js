document.addEventListener('DOMContentLoaded',()=>{
    const data = document.getElementById('data');
    const getData = localStorage.getItem('text');

    data.innerHTML = getData;
})