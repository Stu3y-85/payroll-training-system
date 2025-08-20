function loadDataSet() {
    var temp = '[';
    var mainPage = '{"fileName":"Main.png", "controls": [' + 
        '{"name":"Workers", "description":"text to go here", "minX":30, "maxX":85, "minY":50, "maxY":95, "nextFile":"EmpSummary1.png"},' + 
        '{"name":"Clients", "description":"text to go here", "minX":120, "maxX":170, "minY":50, "maxY":95, "nextFile":""},' + 
        '{"name":"Placements", "description":"text to go here", "minX":200, "maxX":270, "minY":50, "maxY":95, "nextFile":""},' + 
        '{"name":"Timesheets", "description":"text to go here", "minX":290, "maxX":350, "minY":50, "maxY":95, "nextFile":""},' + 
        '{"name":"Import", "description":"text to go here", "minX":390, "maxX":440, "minY":50, "maxY":95, "nextFile":""},' + 
        '{"name":"Scanning", "description":"text to go here", "minX":475, "maxX":530, "minY":50, "maxY":95, "nextFile":""},' + 
        '{"name":"Prelist", "description":"text to go here", "minX":570, "maxX":620, "minY":50, "maxY":95, "nextFile":""},' + 
        '{"name":"Payroll", "description":"text to go here", "minX":660, "maxX":700, "minY":50, "maxY":95, "nextFile":""},' + 
        '{"name":"Advice Print", "description":"text to go here", "minX":740, "maxX":810, "minY":50, "maxY":95, "nextFile":""},' + 
        '{"name":"Invoicing", "description":"text to go here", "minX":840, "maxX":890, "minY":50, "maxY":95, "nextFile":""},' + 
        '{"name":"Leavers", "description":"text to go here", "minX":930, "maxX":975, "minY":50, "maxY":95, "nextFile":""},' + 
        '{"name":"Prospects", "description":"text to go here", "minX":1670, "maxX":1730, "minY":50, "maxY":95, "nextFile":""},' + 
        '{"name":"Dashboard", "description":"text to go here", "minX":1760, "maxX":1820, "minY":50, "maxY":95, "nextFile":""},' + 
        '{"name":"Backup", "description":"text to go here", "minX":1830, "maxX":1880, "minY":50, "maxY":95, "nextFile":""}' + 
    ']}';

    var empSummary1 = '{"fileName":"EmpSummary1.png", "controls": [' + 
        '{"name":"Office", "description":"text to go here", "minX":540, "maxX":595, "minY":318, "maxY":336, "nextFile":""},' + 
        '{"name":"Close", "description":"text to go here", "minX":1390, "maxX":1407, "minY":199, "maxY":213, "nextFile":"Main.png"}' + 
    ']}';

    temp += mainPage + ',';
    temp += empSummary1 + ']';

    dataset = JSON.parse(temp);
}