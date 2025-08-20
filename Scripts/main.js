var dataset;
var mH;
var mB;
var nF;

function loadContent() {
    loadDataSet();
    document.getElementById('iMain').src = 'Images/Main.png';
    document.getElementById('iMain').addEventListener('click', function(e) { 
        e.preventDefault(); 
        imageClicked(e); 
    });
}

function imageClicked(e) {
    var rect = e.target.getBoundingClientRect();
    var xPos = e.clientX - rect.left;
    var yPos = e.clientY - rect.top;
    
    mH = '';
    mB = '';
    nF = '';
    getTextForModal(Math.round(xPos), Math.round(yPos));
    
    var modal = document.getElementById('mInfo');
    var modalHeader = document.getElementById('hInfo');
    var modalBody = document.getElementById('dInfoBody');
    var closeButton = document.getElementsByClassName('close')[0];
    
    if (mH != '' && mB != '') {
        modalHeader.innerText = mH;
        modalBody.innerHTML = mB;
        modal.style.display = 'block';
        
        closeButton.onclick = function() {
            modal.style.display = 'none';
            if (nF && nF != '' && nF != 'undefined') {
                setTimeout(function() {
                    document.getElementById('iMain').src = 'Images/' + nF;
                }, 100);
            }
        };
    }
}

function getTextForModal(x, y) {
    var imageName = document.getElementById('iMain').src.split('/');
    imageName = imageName[imageName.length - 1];
    
    for (var i = 0; i < dataset.length; i++) {
        if (dataset[i].fileName === imageName) {
            var controls = dataset[i].controls;
            for (var j = 0; j < controls.length; j++) {
                var control = controls[j];
                if (x >= control.minX && x <= control.maxX && 
                    y >= control.minY && y <= control.maxY) {
                    mH = control.name;
                    mB = control.description;
                    nF = control.nextFile;
                    return;
                }
            }
            break;
        }
    }
}