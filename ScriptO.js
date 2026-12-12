//#############################
//InputAnaranZao
//#############################
 let Name=document.getElementById('name');
 let FirstName=document.getElementById('firstname');
 let Metier=document.getElementById('Post');

//#############################
//GetInputAnaranZao
//#############################
let nom=document.getElementById('NoM');
let prenom=document.getElementById('Prenom');
let job=document.getElementById('metier');

//#############################
//ConditionForInputAnaranZao
//#############################
Name.addEventListener('input', function(event){
    event.preventDefault();
    nom.textContent=Name.value;
})

FirstName.addEventListener('input', function(event){
    event.preventDefault();
    prenom.textContent=FirstName.value;
})

Metier.addEventListener('input', function(event){
    event.preventDefault();
    job.textContent=Metier.value;
})

//##############################
//InputContact
//##############################
let position=document.getElementById('Adiresy');
let mail=document.getElementById('Mailaka');
let phone=document.getElementById('Finday');

//##############################
//GetInputContact
//##############################
let localisation=document.getElementById('Adresse');
let valopy=document.getElementById('Email');
let android=document.getElementById('Telephone');

//#############################
//GetInputContactToLife
//#############################
position.addEventListener('input', function(event){
    event.preventDefault();
    localisation.textContent=position.value;
    localisation.style.listStyle='square'
    
})
mail.addEventListener('input', function(event){
    event.preventDefault();
    valopy.textContent=mail.value;
    valopy.style.listStyle='square'
})
phone.addEventListener('input',function(io){
    io.preventDefault();
    android.textContent=phone.value;
    android.style.listStyle='square'
})

//#############################
//InputCompetence
//#############################
let tech1=document.getElementById('comp1');
let tech2=document.getElementById('comp2');
let tech3=document.getElementById('comp3');

//#############################
//GetInputCompetence
//#############################
let combat=document.getElementById('c1');
let combat2=document.getElementById('c2');
let combat3=document.getElementById('c3');

//#############################
//GetInputCompetenceAlive
//#############################
tech1.addEventListener('input', function(ao){
    ao.preventDefault();
    combat.textContent=tech1.value;
    combat.style.listStyle='square'
})

tech2.addEventListener('input', function(ao){
    ao.preventDefault();
    combat2.textContent=tech2.value;
    combat2.style.listStyle='square'
})

tech3.addEventListener('input', function(ao){
    ao.preventDefault();
    combat3.textContent=tech3.value;
    combat3.style.listStyle='square'
})

//#################################
//InputLangue
//#################################
let langueF=document.getElementById('LinguaF');
let langueE=document.getElementById('LinguaE');
let langueM=document.getElementById('LinguaM');

//#################################
//GetInputLangue
//#################################
let spkMalagasy=document.getElementById('Lmalagasy');
let spkFrench=document.getElementById('Lfrench');
let spkAnglais=document.getElementById('Langlais');

//#################################
//GetInputLangueToLIfe
//#################################
langueF.addEventListener('input', function(event){
    event.preventDefault();
    spkFrench.textContent=langueF.value;
})

langueE.addEventListener('input', function(event){
    event.preventDefault();
    spkAnglais.textContent=langueE.value;
})

langueM.addEventListener('input', function(event){
    event.preventDefault();
    spkMalagasy.textContent=langueM.value;
})

//###############################
//InputObj
//###############################
let Nytanjoko=document.getElementById('MyObj');

//###############################
//GetInputObj
//###############################
let Ilaytanjoko=document.getElementById('tanjona');

//###############################
//GetInputObjToLife
//###############################
Nytanjoko.addEventListener('input',function(event){
    event.preventDefault();
    Ilaytanjoko.textContent=Nytanjoko.value;
})

//###############################
//objautonakà
//###############################
const demoObj='Dynamique, sérieux et motivé, je souhaite intégrer votre équipe afin de mettre mes compétences à profit et contribuer efficacement aux objectifs de l\'entreprise.'
const auto=document.getElementById('ObjAuto');
auto.addEventListener('click',()=>{
    Ilaytanjoko.textContent=demoObj;
    Nytanjoko.value=demoObj;
})



//###############################
//InputExps
//###############################
let experience1=document.getElementById('Myexp1');
let experience2=document.getElementById('Myexp2');
let experience3=document.getElementById('Myexp3');

//###############################
//GetInputExps
//###############################
let expert1=document.getElementById('exp1');
let expert2=document.getElementById('exp2');
let expert3=document.getElementById('exp3');

//###############################
//GetInputExpsToLife
//###############################
experience1.addEventListener('input',function(t){
    t.preventDefault();
    expert1.textContent=experience1.value;
    expert1.style.listStyle='square'
})

experience2.addEventListener('input',function(t){
    t.preventDefault();
    expert2.textContent=experience2.value;
    expert2.style.listStyle='square'
})

experience3.addEventListener('input',function(t){
    t.preventDefault();
    expert3.textContent=experience3.value;
    expert3.style.listStyle='square'
})

//###############################
//InputFormatino
//###############################
let CP=document.getElementById('cepe');
let BPC=document.getElementById('bepc');
let PRO=document.getElementById('bacc');

//###############################
//GetInputFormatino
//###############################
let LeCP=document.getElementById('T5')
let Lebepc=document.getElementById('3e');
let Lebacc=document.getElementById('Tle');

//###############################
//GetInputFormatinoToLife
//###############################

CP.addEventListener('input',function(adama){
    adama.preventDefault();
    LeCP.textContent=CP.value;
    LeCP.style.listStyle='square'
})

BPC.addEventListener('input',function(adama){
    adama.preventDefault();
    Lebepc.textContent=BPC.value;
    Lebepc.style.listStyle='square'
})

PRO.addEventListener('input',function(adama){
    adama.preventDefault();
    Lebacc.textContent=PRO.value;
    Lebacc.style.listStyle='square'
})

//##############################
//Manipulation school input && date
//##############################
let MyDaty1=document.querySelector('.Date1');
let MyDaty2=document.querySelector('.Date2');
let MyDaty3=document.querySelector('.Date3');

//##############################
//Manipulation date input
//##############################
let Daty1=document.querySelector('.datyBoss1');
let Daty2=document.querySelector('.datyBoss2');
let Daty3=document.querySelector('.datyBoss3');

//###############################
//toolToShowIt
//###############################
MyDaty1.addEventListener('input',()=>{
    Daty1.textContent=MyDaty1.value + ' | ';
})

MyDaty2.addEventListener('input',()=>{
    Daty2.textContent=MyDaty2.value + ' | ';
})

MyDaty3.addEventListener('input',()=>{
    Daty3.textContent=MyDaty3.value + ' | ';
})


//###############################
//Manip ireo Ecole input
//###############################
let Myschool1=document.querySelector('.Ecole1')
let Myschool2=document.querySelector('.Ecole2')
let Myschool3=document.querySelector('.Ecole3')

//let'sShowIt
let MeuSchool1=document.querySelector('.Ecol1')
let MeuSchool2=document.querySelector('.Ecol2')
let MeuSchool3=document.querySelector('.Ecol3')

//makeItAlive
Myschool1.addEventListener('input',()=>{
    MeuSchool1.textContent=Myschool1.value;
    MeuSchool1.style.listStyle='square'
})

Myschool2.addEventListener('input',()=>{
    MeuSchool2.textContent=Myschool2.value;
    MeuSchool2.style.listStyle='square'
})

Myschool3.addEventListener('input',()=>{
    MeuSchool3.textContent=Myschool3.value;
    MeuSchool3.style.listStyle='square'
})

//###############################
//dateexperiencesInputs
//###############################
let ExpDate1=document.querySelector('.Date4')
let ExpDate2=document.querySelector('.Date5')
let ExpDate3=document.querySelector('.Date6')

//IreoHandray ireo inputs avy ao ami'ny dateexper
let IleDaty1=document.querySelector('.datyAsa1')
let IleDaty2=document.querySelector('.datyAsa2')
let IleDaty3=document.querySelector('.datyAsa3')

//let'smakeItalive
ExpDate1.addEventListener('input',()=>{
    IleDaty1.textContent=ExpDate1.value + ' | ';
})

ExpDate2.addEventListener('input',()=>{
    IleDaty2.textContent=ExpDate2.value  + ' | ';
})

ExpDate3.addEventListener('input',()=>{
    IleDaty3.textContent=ExpDate3.value  + ' | ';
})


//##############################
//WillTakeallmYinputsexp
//##############################
let ExpEse1=document.querySelector('.Ese1')
let ExpEse2=document.querySelector('.Ese2')
let ExpEse3=document.querySelector('.Ese3')

//Let'sShowItonYourResume
let ExpOu1=document.querySelector('.Entreprise1')
let ExpOu2=document.querySelector('.Entreprise2')
let ExpOu3=document.querySelector('.Entreprise3')

//makeItAliveNOw
ExpEse1.addEventListener('input',()=>{
    ExpOu1.textContent=ExpEse1.value;
    ExpOu1.style.listStyle='square'
})
ExpEse2.addEventListener('input',()=>{
    ExpOu2.textContent=ExpEse2.value;
    ExpOu2.style.listStyle='square'
})
ExpEse3.addEventListener('input',()=>{
    ExpOu3.textContent=ExpEse3.value;
    ExpOu3.style.listStyle='square'
})


//###############################
//InputLoisirs
//###############################
let inloisirUn=document.getElementById('Inloisir1');
let inloisirDeux=document.getElementById('Inloisir2');
let inloisirTrois=document.getElementById('Inloisir3');
//###############################
//GetInputLoisirs
//###############################
let LoisirUn=document.getElementById('L1');
let LoisirDeux=document.getElementById('L2');
let LoisirTrois=document.getElementById('L3');
//###############################
//GetInputLoisirsToLife
//###############################
inloisirUn.addEventListener('input',function(a){
    a.preventDefault();
    LoisirUn.textContent=inloisirUn.value;
    LoisirUn.style.listStyle='square'
})

inloisirDeux.addEventListener('input',function(a){
    a.preventDefault();
    LoisirDeux.textContent=inloisirDeux.value;
    LoisirDeux.style.listStyle='square'
})

inloisirTrois.addEventListener('input',function(a){
    a.preventDefault();
    LoisirTrois.textContent=inloisirTrois.value;
    LoisirTrois.style.listStyle='square';
})

//##############################
//UploadinImage
//##############################
const display=document.querySelector('.fondImage');
const uploading=document.getElementById('chooseimage');

uploading.addEventListener('change' ,()=>{
    const reader= new FileReader();
    reader.readAsDataURL(uploading.files[0]);
    reader.onload = ()=>{
        display.style.backgroundImage= `URL(${reader.result})`;
    }
})

//#############################
//print (mbola tsy hay tsara)
//#############################
const PrintOut=document.getElementById('toprint');

PrintOut.addEventListener('click',(event)=>{
    event.preventDefault();

    if(nom.textContent!==Name.value && prenom.textContent!==FirstName.value && job.textContent!==Metier.value){
        alert('misy tsy mety eo')
    }
    else{
        window.print();
    }
})

//#############################
// Export Word (.doc) mila analyse
//#############################
const btnExport = document.getElementById('toexport');

if (btnExport) {
    btnExport.addEventListener('click', (event) => {
        event.preventDefault();

        const anarana = (Name.value.trim()) ? Name.value.trim() : (nom.textContent.trim()) || 'Nom';
        const fanampiny = (FirstName && FirstName.value.trim()) ? FirstName.value.trim() : (prenom && prenom.textContent.trim()) || 'Prenom';
        const asa = (Metier && Metier.value.trim()) ? Metier.value.trim() : (job && job.textContent.trim()) || 'Metier';

        const adiresy = (position && position.value.trim()) || (localisation && localisation.textContent.trim()) || '';
        const mailaka = (mail && mail.value.trim()) || (valopy && valopy.textContent.trim()) || '';
        const finday = (phone && phone.value.trim()) || (android && android.textContent.trim()) || '';

        const compA = (tech1 && tech1.value.trim()) || (combat && combat.textContent.trim()) || '';
        const compB = (tech2 && tech2.value.trim()) || (combat2 && combat2.textContent.trim()) || '';
        const compC = (tech3 && tech3.value.trim()) || (combat3 && combat3.textContent.trim()) || '';

        const langFr = (langueF && langueF.value.trim()) || (spkFrench && spkFrench.textContent.trim()) || '';
        const langEn = (langueE && langueE.value.trim()) || (spkAnglais && spkAnglais.textContent.trim()) || '';
        const langMg = (langueM && langueM.value.trim()) || (spkMalagasy && spkMalagasy.textContent.trim()) || '';

        const tanjonaTexte = (Nytanjoko && Nytanjoko.value.trim()) || (Ilaytanjoko && Ilaytanjoko.textContent.trim()) || '';

        const expA = (experience1 && experience1.value.trim()) || (expert1 && expert1.textContent.trim()) || '';
        const expB = (experience2 && experience2.value.trim()) || (expert2 && expert2.textContent.trim()) || '';
        const expC = (experience3 && experience3.value.trim()) || (expert3 && expert3.textContent.trim()) || '';

        const formA = (CP && CP.value.trim()) || (LeCP && LeCP.textContent.trim()) || '';
        const formB = (BPC && BPC.value.trim()) || (Lebepc && Lebepc.textContent.trim()) || '';
        const formC = (PRO && PRO.value.trim()) || (Lebacc && Lebacc.textContent.trim()) || '';

        const loisirA = (inloisirUn && inloisirUn.value.trim()) || (LoisirUn && LoisirUn.textContent.trim()) || '';
        const loisirB = (inloisirDeux && inloisirDeux.value.trim()) || (LoisirDeux && LoisirDeux.textContent.trim()) || '';
        const loisirC = (inloisirTrois && inloisirTrois.value.trim()) || (LoisirTrois && LoisirTrois.textContent.trim()) || '';

        const htmlWord = `
            <html>
            <head>
                <meta charset="utf-8">
                <title>CV - ${fanampiny} ${anarana}</title>
                <style>
                    body { font-family: "Times New Roman", serif; font-size: 12pt; color: #111111; }
                    table { width: 100%; border-collapse: collapse; }
                    td { vertical-align: top; padding: 10px; }
                    .col-gauche { width: 32%; background-color: #dbeafe; }
                    .col-droite { width: 68%; }
                    h1 { margin: 0; font-size: 20pt; text-transform: uppercase; }
                    h2 { margin: 0 0 6px 0; font-size: 13pt; color: navy; text-transform: uppercase; border-bottom: 1px solid navy; }
                    ul { margin: 4px 0 12px 18px; padding: 0; }
                    li { margin-bottom: 4px; }
                    .sarykely{border:solid 5rem; width: 90%; height:2rem;}
                </style>
            </head>
            <body>
                <table>
                    <tr>
                        <td class="col-gauche">
                          photo 4x4                       
                        </td> 
                        <td class="col-droite"> 
                            <h1>${fanampiny} ${anarana}</h1>
                            <p><strong>${asa}</strong></p>
                        </td>
                    </tr>
                    <tr>
                        <div class="sarykely">
                            photo 4x4
                        </div>
                            
                        <td class="col-gauche">
                            <h2>Profil</h2>
                            <ul>
                                <li>${adiresy}</li>
                                <li>${mailaka}</li>
                                <li>${finday}</li>
                            </ul>

                            <h2>Compétences</h2>
                            <ul>
                                <li>${compA}</li>
                                <li>${compB}</li>
                                <li>${compC}</li>
                            </ul>

                            <h2>Langues</h2>
                            <ul>
                                <li>${langFr}</li>
                                <li>${langEn}</li>
                                <li>${langMg}</li>
                            </ul>
                        </td>
                        <td class="col-droite">

                            <h2>Objectif</h2>
                            <p>${tanjonaTexte}</p>

                            <h2>Expériences</h2>
                            <ul>
                                <li>${expA}</li>
                                <li>${expB}</li>
                                <li>${expC}</li>
                            </ul>

                            <h2>Formation</h2>
                            <ul>
                                <li>${formA}</li>
                                <li>${formB}</li>
                                <li>${formC}</li>
                            </ul>

                            <h2>Loisirs</h2>
                            <ul>
                                <li>${loisirA}</li>
                                <li>${loisirB}</li>
                                <li>${loisirC}</li>
                            </ul>
                        </td>
                    </tr>
                </table>
            </body>
            </html>
        `;

        const blob = new Blob(['\ufeff', htmlWord], {
            type: 'application/msword;charset=utf-8'
        });

        const url = URL.createObjectURL(blob);
       const lien = document.createElement('a');
        lien.href = url;
        lien.download = `CV_${fanampiny}_${anarana}.doc`;
        document.body.appendChild(lien);
        lien.click();
        document.body.removeChild(lien);
        URL.revokeObjectURL(url);
    });
}

//####################################
//btn reset input
//####################################
const btnClear=document.getElementById('clearInput');
let AllInput=document.querySelectorAll('.miditra');

/*btnClear.addEventListener('click',(m)=>{
    m.preventDefault();
    AllInput.forEach((AllInput)=>{
       if(AllInput.innerHTML!==''){
        AllInput.innerHTML='';
       } else{
        alert('banga be ato')
       }
    })
})*/

btnClear.addEventListener('click', (m) => {
    m.preventDefault();

    AllInput.forEach((champ) => {
        champ.value = '';
    });

    nom.textContent = '';
    prenom.textContent = '';
    job.textContent = '';
    localisation.textContent = '';
    localisation.style.listStyle = 'none';
    valopy.textContent = '';
    valopy.style.listStyle = 'none';
    android.textContent = '';
    android.style.listStyle = 'none';
    combat.textContent = '';
    combat.style.listStyle = 'none';
    combat2.textContent = '';
    combat2.style.listStyle = 'none';
    combat3.textContent = '';
    combat3.style.listStyle = 'none';
    spkFrench.textContent = '';
    spkAnglais.textContent = '';
    spkMalagasy.textContent = '';
    Ilaytanjoko.textContent = '';
    expert1.textContent = '';
    expert1.style.listStyle = 'none';
    expert2.textContent = '';
    expert2.style.listStyle = 'none';
    expert3.textContent = '';
    expert3.style.listStyle = 'none';
    LeCP.textContent = '';
    LeCP.style.listStyle = 'none';
    Lebepc.textContent = '';
    Lebepc.style.listStyle = 'none';
    Lebacc.textContent = '';
    Lebacc.style.listStyle = 'none';
    LoisirUn.textContent = '';
    LoisirUn.style.listStyle = 'none';
    LoisirDeux.textContent = '';
    LoisirDeux.style.listStyle = 'none';
    LoisirTrois.textContent = '';
    LoisirTrois.style.listStyle = 'none';
    //makeItAliveNOw
    ExpOu1.textContent='';
    ExpOu2.textContent='';
    ExpOu3.textContent='';

    IleDaty1.textContent='';
    IleDaty2.textContent='';
    IleDaty3.textContent='';
    Daty1.textContent='',Daty2.textContent='',Daty3.textContent='';
    MeuSchool1.textContent='',MeuSchool2.textContent='',MeuSchool3.textContent='';
    

    alert('Voafafa avokoa');

});

//####################################
//btn4theme
//####################################
const btnClassique=document.getElementById('classe');
const btnModerne=document.getElementById('Modern');
const btnSombre=document.getElementById('Sombre');
const btnCreative=document.getElementById('Create');
const btnNative=document.getElementById('Native');
const btnDefaut=document.getElementById('Defaut');

let sisiny=document.getElementById('partieUn')
let titre=document.querySelectorAll('h4');
let detail=document.querySelectorAll('li');
let fanampy=document.getElementById('Prenom');
let anara=document.getElementById('NoM');
let asa=document.getElementById('metier');


btnClassique.addEventListener('click',()=>{
    sisiny.style.backgroundColor='#EFF6FF';
    fanampy.style.color='#1E3A8A';
    anara.style.color='#1E3A8A';
    asa.style.color='#1F2937';
    titre.forEach((h4)=>{
        h4.style.color='#1E3A8A';
    })
    detail.forEach((p)=>{
        p.style.color='#1F2937';
    })
});

btnModerne.addEventListener('click',()=>{
    sisiny.style.backgroundColor='#0517433a';
    fanampy.style.color='#0F766E';
    anara.style.color='#0F766E';
    asa.style.color='#111827';
    titre.forEach((h4)=>{
        h4.style.color='#0F766E';
    })
    detail.forEach((p)=>{
        p.style.color='#111827';
    })
});

btnSombre.addEventListener('click',()=>{
    sisiny.style.backgroundColor='#141e291e';
    fanampy.style.color='#374151';
    anara.style.color='#374151';
    asa.style.color='#111827';
    titre.forEach((h4)=>{
        h4.style.color='#374151';
    })
    detail.forEach((p)=>{
        p.style.color='#1F2937';
    })
});

btnCreative.addEventListener('click',()=>{
    sisiny.style.backgroundColor='#dd5c64';
    fanampy.style.color='#9F1239';
    anara.style.color='#9F1239';
    asa.style.color='#dd5c64';
    titre.forEach((h4)=>{
        h4.style.color='#9F1239';
    })
    detail.forEach((p)=>{
        p.style.color='#1F2937';
    })
});

btnNative.addEventListener('click',()=>{
    sisiny.style.backgroundColor='#64cc69';
    fanampy.style.color='#0e5329';
    anara.style.color='#0e5329';
    asa.style.color='#64cc69';
    titre.forEach((h4)=>{
        h4.style.color='#0e5329';
    })
    detail.forEach((p)=>{
        p.style.color='#1F2937';
    })
});

btnDefaut.addEventListener('click',()=>{
    sisiny.style.backgroundColor='rgba(16, 86, 177, 0.582)';
    fanampy.style.color='#000';
    anara.style.color='#000';
    asa.style.color='navy';
    titre.forEach((h4)=>{
        h4.style.color='navy';
    })
    detail.forEach((p)=>{
        p.style.color='#000';
    })
});

let accueil=document.getElementById('trano');
accueil.addEventListener('click', ()=>{
    window.location.href='index.html';
})

//########################################
//styLing
//########################################
let styleDefault=document.getElementById('ThemeDefault');
let styleOne=document.getElementById('Theme');
let styleTwo=document.getElementById('Theme2');
let styleThree=document.getElementById('Theme3');
let styleFour=document.getElementById('Theme4');

styleDefault.addEventListener('click',()=>{
    sisiny.style.backgroundColor='var(--btnhover)';
    sisiny.style.border='';
    sisiny.style.borderTopLeftRadius='0.5rem';
    sisiny.style.borderTopRightRadius='0.5rem';
    display.style.borderTopLeftRadius='0.5rem';
    display.style.borderTopRightRadius='0.5rem';
    display.style.borderBottomLeftRadius='0.5rem';
    display.style.borderBottomRightRadius='0.5rem';
})

 styleOne.addEventListener('click',(e)=>{
    e.preventDefault();
    sisiny.style.borderTopLeftRadius='4rem';
    sisiny.style.borderTopRightRadius='4rem';
    sisiny.style.border='double 0.3rem';
    display.style.borderTopLeftRadius='5rem';
    display.style.borderTopRightRadius='5rem';
    display.style.borderBottomLeftRadius='0.5rem';
    display.style.borderBottomRightRadius='0.5rem';

 })

 styleTwo.addEventListener('click',(eva)=>{
    eva.preventDefault();
    sisiny.style.borderTopLeftRadius='7rem';
    sisiny.style.borderTopRightRadius='7rem';
    sisiny.style.border='dashed 0.1rem';
    display.style.borderTopLeftRadius='6.5rem';
    display.style.borderBottomLeftRadius='6.5rem';
    display.style.borderTopRightRadius='6.5rem';
    display.style.borderBottomRightRadius='6.5rem';
 })

styleThree.addEventListener('click',()=>{
    sisiny.style.borderTopLeftRadius='0.5rem';
    sisiny.style.borderTopRightRadius='5rem';
    sisiny.style.border='solid 0.3rem';
    display.style.borderTopLeftRadius='1rem';
    display.style.borderTopRightRadius='4.5rem';
    display.style.borderBottomLeftRadius='0.5rem';
    display.style.borderBottomRightRadius='0.5rem';
})

styleFour.addEventListener('click',()=>{
    sisiny.style.borderTopLeftRadius='0.5rem';
    sisiny.style.borderTopRightRadius='5rem';
    sisiny.style.borderBottomLeftRadius='5rem';
    sisiny.style.borderBottomRightRadius='0.5rem';
    sisiny.style.border='solid 0.3rem';
    display.style.borderTopLeftRadius='0.5rem';
    display.style.borderTopRightRadius='4.5rem';
    display.style.borderBottomLeftRadius='4.5rem';
    display.style.borderBottomRightRadius='0.5rem';
})