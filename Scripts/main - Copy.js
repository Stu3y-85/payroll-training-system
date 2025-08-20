var dataset;
var mH;
var mB;
var nF;

function loadContent() {
    loadDataSet();
    updateImage('Images/Main.png');
    document.getElementById('iMain').addEventListener('click', function(e) { e.preventDefault(); imageClicked(e); });
}

function updateImage(path) {
    document.getElementById('iMain').src = path;
}

function imageClicked(e) {
    var xPos = e.clientX;
    var yPos = e.clientY;
    mH = '';
    mB = '';
    nF = '';
    getTextForModal(xPos,yPos);
    var m = document.getElementById('mInfo');
    var mHead = document.getElementById('hInfo');
    var mBody = document.getElementById('dInfoBody');
    var mClose = document.getElementsByClassName('close')[0];
    mHead.innerText = mH;
    mBody.innerHTML = mB;
    if (nF != '') {
        var nextFile = '<p>Clicking this option changes the active form. <button type="button" class="changeForm">Continue</button></p>';
        mBody.innerHTML += nextFile;
        var btnOpen = document.getElementsByClassName('changeForm')[0];
        btnOpen.onclick = () => {
            m.style.display = 'none';
            updateImage('Images/' + nF);
        }
    }
    if (mH != '' && mB != '') {
        m.style.display = 'block';
    } else {
        m.style.display = "none";
    }
    mClose.onclick = () => {
        m.style.display = 'none';
    }
}

function getTextForModal(x,y) {
    var imageName = document.getElementById('iMain').src.split('/');
    imageName = imageName[imageName.length - 1];
    var noFiles = dataset.length;
    for (i=0; i<noFiles; i++) {
        if (dataset[i].fileName === imageName){
            var noControls = dataset[i].controls.length;
            for (j=0; j<noControls; j++) {
                var line = dataset[i].controls[j];
                if (x >= line.minX && x <= line.maxX && y >= line.minY && y <= line.maxY) {
                    mH = line.name;
                    mB = line.description;
                    nF = line.nextFile;
                    j = noControls;
                    i = noFiles;
                }
            }
        }
    }
}