// Get input element
let search = document.getElementById('fillter-input');

// Add event listener
search.addEventListener('keyup', filterNames);

function filterNames() {
    // Get value of input
    let searchVal = document.getElementById('fillter-input').value.toUpperCase();
    
    // Get all li items with class 'collection-item'
    let li = document.querySelectorAll('li.collection-item');

    // Loop through collection-item lis
    for (let i = 0; i < li.length; i++) {
        let a = li[i].getElementsByTagName('a')[0];
        
        //  textContent for cleaner text access
        if (a.textContent.toUpperCase().indexOf(searchVal) > -1) {
            li[i].style.display = '';
        } else {
            li[i].style.display = 'none';
        }
    }
}