fetch('splash.html')
    .then(res => res.text())
    .then(html => {
        document.getElementById('splash-container').innerHTML = html;
    });