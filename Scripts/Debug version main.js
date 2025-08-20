function loadContent() {
    document.getElementById('iMain').src = 'Images/Main.png';
    document.getElementById('iMain').addEventListener('click', debugCoordinates);
}

function debugCoordinates(e) {
    var rect = e.target.getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;
    alert('Coordinates: X=' + Math.round(x) + ', Y=' + Math.round(y));
    console.log('Coordinates: X=' + Math.round(x) + ', Y=' + Math.round(y));
}