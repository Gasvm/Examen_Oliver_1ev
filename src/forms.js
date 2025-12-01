const handleFillCountry = _.debounce((ev) => {
    const node = ev.target.parentNode.getElementsByClassName('search-box')[0];
    node.style.display = 'initial';
    node.innerHTML = '';

    let inputText = ev.target.value.toLowerCase();
    console.log(`search for ${inputText}`);

    for (let country of countryList) {
        let row = document.createElement('div');
        row.innerText = country;
        row.onclick = selectCountry;

        if (country.toLowerCase().includes(inputText)) {
            node.appendChild(row);
        }
    }
}, 300);

//
function validateName(event) {
    const name = event.target.value

    if (name === '') {
        showElementWithClassName(event.target, 'invalid-feedback')
        hideElementWithClassName(event.target, 'valid-feedback')
    }
    else if (name.length <= 8) {
        showElementWithClassName(event.target, 'invalid-feedback')
        hideElementWithClassName(event.target, 'valid-feedback')
    } else {
        showElementWithClassName(event.target, 'valid-feedback')
        hideElementWithClassName(event.target, 'invalid-feedback')
    }
}

function validatePassword(event) {
    const password = event.target.value;

    if (password === '') {
        showElementWithClassName(event.target, 'invalid-feedback')
        hideElementWithClassName(event.target, 'valid-feedback')
    } else if (password.length < 8) {
        showElementWithClassName(event.target, 'invalid-feedback')
        hideElementWithClassName(event.target, 'valid-feedback')
    } else if (!/[A-Z]/.test(password)) {
        showElementWithClassName(event.target, 'invalid-feedback')
        hideElementWithClassName(event.target, 'valid-feedback')
    } else if (!/[a-z]/.test(password)) {
        showElementWithClassName(event.target, 'invalid-feedback')
        hideElementWithClassName(event.target, 'valid-feedback')
    } else if (!/\d/.test(password)) {
        showElementWithClassName(event.target, 'invalid-feedback')
        hideElementWithClassName(event.target, 'valid-feedback')
    } else {
        showElementWithClassName(event.target, 'valid-feedback')
        hideElementWithClassName(event.target, 'invalid-feedback')
    }
    return
}

function validateEmail(event) {
    const email = event.target.value;

    if (!email.includes('@')) {
        showElementWithClassName(event.target, 'invalid-feedback')
        hideElementWithClassName(event.target, 'valid-feedback')
    } else if (email.split('@').length < 2) {
        showElementWithClassName(event.target, 'invalid-feedback')
        hideElementWithClassName(event.target, 'valid-feedback')
    } else if (email.split('@')[0].length < 1) {
        showElementWithClassName(event.target, 'invalid-feedback')
        hideElementWithClassName(event.target, 'valid-feedback')
    } else if (email.split('@')[1].split('.').length < 2) {
        showElementWithClassName(event.target, 'invalid-feedback')
        hideElementWithClassName(event.target, 'valid-feedback')
    } else {
        showElementWithClassName(event.target, 'valid-feedback')
        hideElementWithClassName(event.target, 'invalid-feedback')
    }
}


// general register
function register(event) {
    // check if name is fullfiled
    // check if email is fullfiled
    // check if password is fullfiled
    // check if gender is selected
    // check if checkbox with "I confirm that all data are correct" is checked


    // then, send a POST to localhost:3000/register with all the data in the body as a JSON
    fetch('http://localhost:3000/', {
        method: 'POST',
        body: JSON.stringify({
            'name': 'sample'
        }),
        headers: {
            'Content-type': 'application/json'
        },
    })
    event.preventDefault();
    return false;
}

// utility functions
function showElementWithClassName(node, className) {
    node.parentNode.getElementsByClassName(className)[0].style.display = 'initial'
}
function hideElementWithClassName(node, className) {
    node.parentNode.getElementsByClassName(className)[0].style.display = 'none'
}
function selectCountry(event) {
    console.log(event);
    document.forms[0].country.value = event.target.innerText

    const node = document.getElementsByClassName('search-box')[0]
    node.style.display = 'none'
    node.innerHTML = ''
}

function init() {
    let items = document.getElementsByClassName('valid-feedback')
    for (const item of items) {
        item.style.display = 'none'
    }
    items = document.getElementsByClassName('invalid-feedback')
    for (const item of items) {
        item.style.display = 'none'
    }

    document.getElementsByClassName('search-box')[0].style.display = 'none'
}

init()