let dataset=[];
let lineChart;

// ================= LOAD CSV =================
fetch("data2026.csv")
.then(response=>response.text())
.then(csv=>{

    const data =
        Papa.parse(csv,{
            delimiter:";",
            skipEmptyLines:true
        }).data;

    dataset = data.slice(2)
    .filter(r=>r[1])
    .map(r=>({

        penyakit:r[1],

        bulanan:[
            num(r[2]),
            num(r[3]),
            num(r[4]),
            num(r[5]),
            num(r[6]),
            num(r[7]),
            num(r[8])
        ],

        total:num(r[9])
    }));

    initDashboard();
});

function num(val){
    return parseFloat(
        val.replace(",",".")
    ) || 0;
}

// ================= INIT =================
function initDashboard(){

    createBar();
    createPie();
    createDropdown();

    updateLine(dataset[0]);
}

// ================= BAR =================
function createBar(){

new Chart(
document.getElementById("barChart"),
{
type:"bar",
data:{
labels:dataset.map(d=>d.penyakit),
datasets:[{
label:"Total Kasus",
data:dataset.map(d=>d.total)
}]
}
});
}

// ================= PIE =================
function createPie(){

const top5=[...dataset]
.sort((a,b)=>b.total-a.total)
.slice(0,5);

new Chart(
document.getElementById("pieChart"),
{
type:"pie",
data:{
labels:top5.map(d=>d.penyakit),
datasets:[{
data:top5.map(d=>d.total)
}]
}
});
}

// ================= DROPDOWN =================
function createDropdown(){

const select=
document.getElementById("diseaseSelect");

dataset.forEach(d=>{
let opt=document.createElement("option");
opt.value=d.penyakit;
opt.text=d.penyakit;
select.appendChild(opt);
});

select.addEventListener("change",()=>{
updateLine(
dataset.find(d=>d.penyakit===select.value)
);
});
}

// ================= LINE =================
function updateLine(data){

if(lineChart) lineChart.destroy();

lineChart=new Chart(
document.getElementById("lineChart"),
{
type:"line",
data:{
labels:["M1","M2","M3","M4","M5","M6","M7"],
datasets:[{
label:data.penyakit,
data:data.bulanan,
tension:0.4
}]
}
});
}