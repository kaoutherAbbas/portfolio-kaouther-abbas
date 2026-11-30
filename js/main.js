(function(){
var d=document.documentElement,b=document.getElementById('lang');
function set(l){d.lang=l;document.title=l==='fr'?'Kaouther Abbas — Embarqué · IA · Vision par ordinateur':'Kaouther Abbas — Embedded · AI · Computer Vision';try{localStorage.setItem('lang',l)}catch(e){}}
var s=null;try{s=localStorage.getItem('lang')}catch(e){}
if(!s){s=(navigator.language||'fr').slice(0,2)==='en'?'en':'fr'}
set(s);
b.addEventListener('click',function(){set(d.lang==='fr'?'en':'fr')});
var T=function(a,b){return '<span class="fr">'+a+'</span><span class="en">'+b+'</span>'};
var X=function(v){return typeof v==='string'?v:T(v[0],v[1])};
var chips=function(a){return '<div class="chips">'+a.map(function(c){return '<span class="chip">'+X(c)+'</span>'}).join('')+'</div>'};
var flow=function(a){return '<div class="flow">'+a.map(function(n){return n==='>'?'<span class="arr">→</span>':'<span class="node'+(n[2]==='h'?' hl':'')+'">'+X(n)+'</span>'}).join('')+'</div>'};
var kpis=function(a){return '<div class="kpis">'+a.map(function(k){return '<div class="kpi"><b>'+X(k[0])+'</b><span>'+X(k[1])+'</span></div>'}).join('')+'</div>'};
var list=function(a){return '<ul class="pl">'+a.map(function(l){return '<li>'+X(l)+'</li>'}).join('')+'</ul>'};
var $=function(id){return document.getElementById(id)};
$('pil').innerHTML=[["IA embarquée (Edge AI)","Embedded AI (Edge AI)"],["Systèmes embarqués et IoT","Embedded systems and IoT"],["Automatisation industrielle","Industrial automation"],["Robotique et architectures cyber-physiques","Robotics and cyber-physical architectures"],["Vision par ordinateur","Computer vision"]].map(function(p){return '<div class="card"><span></span><div>'+X(p)+'</div></div>'}).join('');
$('sk').innerHTML=[
[["IA et vision","AI and vision"],["Python","YOLOv8","OpenCV","PyTorch",["Traitement d’image","Image processing"]]],
[["Systèmes embarqués","Embedded systems"],["NVIDIA Jetson Orin Nano","Raspberry Pi","ESP32","Arduino","FPGA / VHDL"]],
[["Automatisme et robotique","Automation and robotics"],["Siemens S7-1200 / S7-1500","LOGO!","Mitsubishi","TIA Portal","RT ToolBox3"]],
[["Communication industrielle","Industrial communication"],["CAN","PROFINET","Modbus","OPC UA","UDP / TCP","ROS 2"]],
[["Électronique","Electronics"],[["Conception PCB","PCB design"],"EasyEDA","Proteus"]],
[["Développement","Development"],["C++","Python","Java","MATLAB","HTML"]],
[["Environnement","Environment"],["Ubuntu Linux","Docker","Git"]]
].map(function(c){return '<div class="card rv"><h3>'+X(c[0])+'</h3>'+chips(c[1])+'</div>'}).join('');
var P=[
{
    n:"01",
    t:"NEURILYS / NYSTADIAG",

    b:[
        "Projet collaboratif de recherche et développement · Initiative entrepreneuriale",
        "Collaborative research and development project · Entrepreneurial initiative "
    ],

    d:[
        " Conception et développement d’un prototype de recherche en vision par ordinateur et suivi oculaire pour l’analyse du nystagmus.",
        "Conception and development of a research prototype using computer vision and eye tracking for nystagmus analysis."
    ],

    f:[
        ["Caméra IR IMX290 (lunettes)","IMX290 IR camera (glasses)"],
        '>',
        ["Raspberry Pi 4 · acquisition","Raspberry Pi 4 · acquisition"],
        '>',
        ["Détection de la pupille","Pupil detection"],
        '>',
        ["Suivi du centre pupillaire","Pupil-center tracking"],
        '>',
        ["Calibration et estimation du regard","Calibration and gaze estimation"],
        '>',
        ["Analyse des mouvements oculaires","Eye-movement analysis"]
    ],

    k:["Python","OpenCV","YOLO","Raspberry Pi 4","IMX290","Computer Vision"]
},

{n:"02",t:["Cellule de tri cyber-physique autonome guidée par Edge AI","Autonomous cyber-physical sorting cell driven by Edge AI"],

b:[
    "PFE Master 2 · USTHB · 2025–2026 · Dispositif « Un diplôme, une start-up » (Arrêté 1275)",
    "Master’s thesis project · USTHB · 2025–2026 · “One Degree, One Startup” initiative (Ministerial Decree 1275)"
],

d:[
    "Conception et développement d’une cellule de tri cyber-physique autonome combinant Edge AI, automatisation industrielle et robotique. Projet réalisé dans le cadre du PFE de Master 2 et inscrit dans le dispositif « Un diplôme, une start-up » (Arrêté 1275).",
    "Design and development of an autonomous cyber-physical sorting cell combining Edge AI, industrial automation and robotics. Developed as a Master’s thesis project under the “One Degree, One Startup” initiative (Ministerial Decree 1275)."
],

m:[[["16,8 ms","16.8 ms"],["Inférence YOLOv8n","YOLOv8n inference"]],[["92,8 %","92.8%"],"mAP"],["15 ms",["Latence OPC UA","OPC UA latency"]]],
f:[["Jetson Orin Nano · YOLOv8n","Jetson Orin Nano · YOLOv8n"],["UDP asynchrone · ROS 2","Async UDP · ROS 2"],["Siemens S7-1200","Siemens S7-1200"],["OPC UA","OPC UA"],["Bras Mitsubishi","Mitsubishi arm"],["Dashboard SCADA (Flask)","SCADA dashboard (Flask)"],["Interlock de validation croisée : automate · capteur Balluff · IA","Cross-validation interlock: PLC · Balluff sensor · AI","h"]],
l:[["Déploiement de YOLOv8n : inférence de 16,8 ms, mAP de 92,8 %","YOLOv8n deployment: 16.8 ms inference, 92.8% mAP"],["Communication asynchrone UDP avec ROS 2","Asynchronous UDP communication with ROS 2"],["Communication OPC UA avec une latence de 15 ms","OPC UA communication with 15 ms latency"],["Dashboard SCADA dynamique développé avec Flask","Dynamic SCADA dashboard built with Flask"]],
k:["YOLOv8n","Jetson Orin Nano","S7-1200","Mitsubishi","ROS 2","OPC UA","UDP","Flask","Balluff"]},


{n:"03",t:"Connected Medical Station (IoT)",b:["IoT · FreeRTOS","IoT · FreeRTOS"],
d:["Architecture multitâche préemptive avec gestion des priorités, sémaphores et queues.","Preemptive multitasking architecture with priority management, semaphores and queues."],
f:[["ESP32 · FreeRTOS","ESP32 · FreeRTOS"],'>',["Acquisition de constantes vitales","Vital-signs acquisition"],'>',["Transmission sécurisée","Secure transmission"],'>',["Passerelle IoT locale","Local IoT gateway"]],k:["ESP32","FreeRTOS","IoT"]},
{n:"04",t:"Mitsubishi Palletizing Robot",b:["Robotique industrielle","Industrial robotics"],
d:["Programmation et simulation avec RT ToolBox3, optimisation des trajectoires.","Programming and simulation with RT ToolBox3, trajectory optimization."],
m:[["+15 %",["Rendement de la cellule de production","Production cell throughput"]]],k:["Mitsubishi","RT ToolBox3"]},
{n:"05",t:"Compressor Control and Safety System",b:["Automatisme","Automation"],
d:["Contrôle et régulation d’un système de compression industrielle avec un automate Siemens LOGO!, sécurité fonctionnelle et interverrouillage matériel.","Control and regulation of an industrial compression system with a Siemens LOGO! PLC, functional safety and hardware interlocking."],k:["Siemens LOGO!"]},
{n:"06",t:"Automated RFID Sorting System",b:["Arduino · RFID","Arduino · RFID"],
d:["Conception d’un convoyeur de tri automatique.","Design of an automatic sorting conveyor."],
m:[["−30 %",["Temps de traitement et de tri","Processing and sorting time"]]],k:["Arduino","RFID"]},
{n:"07",t:["Carte de multiplexage CAN","CAN multiplexing board"],b:["Projet de fin de cycle Licence","Bachelor’s final project"],
d:["Conception PCB sous EasyEDA, programmation C/C++, soudure CMS et DIP, analyse et diagnostic des trames CAN à l’oscilloscope.","PCB design in EasyEDA, C/C++ programming, SMD and DIP soldering, CAN frame analysis and diagnosis with an oscilloscope."],k:["EasyEDA","MCP2515","TJA1050","C / C++","CAN"]},
{n:"08",
t:["Mur végétalisé intelligent – Naftal","Smart Green Wall – Naftal"],
b:["Stage HSE · IoT · Environnement","HSE Internship · IoT · Environment"],
d:[
"Conception d’un système de surveillance environnementale pour un mur végétalisé, basé sur une carte ESP32 connectée à des capteurs permettant l’acquisition de paramètres environnementaux.",
"Design of an environmental monitoring system for a green wall, based on an ESP32 board connected to sensors for environmental data acquisition."
],
f:[
["Capteurs environnementaux","Environmental sensors"],
">",
["ESP32 · Acquisition des données","ESP32 · Data acquisition"],
">",
["Surveillance environnementale","Environmental monitoring"]
],
k:["ESP32","IoT","Capteurs","Électronique embarquée","HSE"]
}
];




var card=function(p){
    var media = '';

    if(p.n === "01"){
    media = '<div class="image-medical">' +
        '<img src="assets/images/nystagmus.png" alt="nystagmus">' +
        '</div>';
    }
    if(p.n === "02"){
        media = '<div class="project-video"><video controls preload="metadata"><source src="assets/videos/demonstration-pfe.mp4" type="video/mp4">Votre navigateur ne supporte pas la vidéo.</video></div>';
    }

    if(p.n === "03"){
    media = '<div class="image-medical">' +
        '<img src="assets/images/medical-station.png" alt="Connected Medical Station IoT">' +
        '</div>';
    }


     if(p.n === "05"){
    media = '<div class="image-medical">' +
        '<img src="assets/images/LOGO.png" alt="LOGO">' +
        '</div>';
    }

     if(p.n === "06"){
    media = '<div class="image-medical">' +
        '<img src="assets/images/RFID.png" alt="Connected RFID IoT">' +
        '</div>';
    }



    if(p.n === "07"){
    media =
        '<div class="image_can">' +
            '<img src="assets/images/schema-multiplexage-can.png" alt="Schéma électronique de multiplexage CAN">' +
        '</div>' +
        '<div class="image_can1">' +
            '<img src="assets/images/multiplexage-can.jpg" alt="Prototype de la carte de multiplexage CAN">' +
        '</div>';
}



    if(p.n === "04"){
        media = '<div class="image_robot"><img src="assets/images/robot_mitsubishi.jpg" alt="Robot Mitsubishi"></div>';
    }
    if(p.n === "08"){
    media = '<div class="image-greenwall">' +
        '<img src="assets/images/mur-vegetalise-naftal.jpg" alt="Mur végétalisé intelligent">' +
        '</div>';
}


    return '<article class="card rv">' +
        '<div class="ph"><div><div class="num">'+p.n+'</div><h3>'+X(p.t)+'</h3></div><span class="badge">'+X(p.b)+'</span></div>' +
        '<p>'+X(p.d)+'</p>' +
        media +
        (p.m?kpis(p.m):'') +
        (p.l?list(p.l):'') +
        (p.f?flow(p.f):'') +
        chips(p.k) +
        '</article>';
};



$('pj').innerHTML=P.slice(0,2).map(card).join('');
$('pg').innerHTML=P.slice(2).map(card).join('');
$('ex').innerHTML=[
["Siemens Algérie",["Stage · Programmation et configuration des automates SIMATIC S7-1500 avec TIA Portal","Internship · Programming and configuration of SIMATIC S7-1500 PLCs with TIA Portal"]],
["Sonelgaz",["Stage · Systèmes électriques et énergétiques, équipements HT/MT","Internship · Electrical and energy systems, HV/MV equipment"]],
["ERENAV",["Stage · Réparation navale et systèmes électroniques embarqués","Internship · Naval repair and embedded electronic systems"]],
["Thomson Sarl Sacomi",["Stage · Maintenance industrielle","Internship · Industrial maintenance"]],
[["Formatrice en robotique","Robotics trainer"],["Animation d’ateliers de robotique pour enfants","Robotics workshops for children"]]
].map(function(e){return '<div class="card rv"><h3>'+X(e[0])+'</h3><p>'+X(e[1])+'</p></div>'}).join('');
$('ed').innerHTML=[
[["Master 2 Électronique des Systèmes Embarqués","Master’s in Embedded Systems Electronics"],"USTHB","2025–2026"],
[["Licence en Électronique","Bachelor’s in Electronics"],"USTHB","2021–2024"],
[["Baccalauréat Mathématiques","Baccalaureate in Mathematics"],"","2021"]
].map(function(e){return '<div class="card rv"><h3>'+X(e[0])+'</h3>'+(e[1]?'<p>'+e[1]+'</p>':'')+'<div class="yr">'+e[2]+'</div></div>'}).join('');
$('lg').innerHTML=[[["Français : courant","French: fluent"]],[["Anglais : intermédiaire supérieur","English: upper-intermediate"]],[["Arabe : langue maternelle","Arabic: native"]]].map(function(l){return '<span class="chip">'+X(l[0])+'</span>'}).join('');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});
var g=document.querySelector('.glow');
window.addEventListener('pointermove',function(e){g.style.setProperty('--mx',e.clientX+'px');g.style.setProperty('--my',e.clientY+'px')},{passive:true});
})();
