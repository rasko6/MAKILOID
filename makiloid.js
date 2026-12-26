makisprite=document.getElementById('maki'); //a picture of the singer
const queuelings = []; //there go phonemes entered by client
let filesaredisabled = false;
let obarlaydissmissable = false;
let canTouch = true; //for booping delay on chibi

const sounds = {
    br1: new Audio('voice/br1.wav'),
    br2: new Audio('voice/br2.wav'),
    a: new Audio('voice/a.wav'),
    ba: new Audio('voice/ba.wav'),
    be: new Audio('voice/be.wav'),
    bi: new Audio('voice/bi.wav'),
    bo: new Audio('voice/bo.wav'),
    bu: new Audio('voice/bu.wav'),
    bya: new Audio('voice/bya.wav'),
    byo: new Audio('voice/byo.wav'),
    byu: new Audio('voice/byu.wav'),
    cha: new Audio('voice/cha.wav'),
    che: new Audio('voice/che.wav'),
    chi: new Audio('voice/chi.wav'),
    cho: new Audio('voice/cho.wav'),
    chu: new Audio('voice/chu.wav'),
    da: new Audio('voice/da.wav'),
    de: new Audio('voice/de.wav'),
    di: new Audio('voice/di.wav'),
    do: new Audio('voice/do.wav'),
    du: new Audio('voice/du.wav'),
    e: new Audio('voice/e.wav'),
    fa: new Audio('voice/fa.wav'),
    fe: new Audio('voice/fe.wav'),
    fi: new Audio('voice/fi.wav'),
    fo: new Audio('voice/fo.wav'),
    fu: new Audio('voice/fu.wav'),
    ga: new Audio('voice/ga.wav'),
    ge: new Audio('voice/ge.wav'),
    gi: new Audio('voice/gi.wav'),
    go: new Audio('voice/go.wav'),
    gu: new Audio('voice/gu.wav'),
    gya: new Audio('voice/gya.wav'),
    gye: new Audio('voice/gye.wav'),
    gyo: new Audio('voice/gyo.wav'),
    gyu: new Audio('voice/gyu.wav'),
    ha: new Audio('voice/ha.wav'),
    he: new Audio('voice/he.wav'),
    hi: new Audio('voice/hi.wav'),
    ho: new Audio('voice/ho.wav'),
    hu: new Audio('voice/hu.wav'),
    hya: new Audio('voice/hya.wav'),
    hyo: new Audio('voice/hyo.wav'),
    hyu: new Audio('voice/hyu.wav'),
    i: new Audio('voice/i.wav'),
    ja: new Audio('voice/ja.wav'),
    je: new Audio('voice/je.wav'),
    ji: new Audio('voice/ji.wav'),
    jo: new Audio('voice/jo.wav'),
    ju: new Audio('voice/ju.wav'),
    ka: new Audio('voice/ka.wav'),
    ke: new Audio('voice/ke.wav'),
    ki: new Audio('voice/ki.wav'),
    ko: new Audio('voice/ko.wav'),
    ku: new Audio('voice/ku.wav'),
    kya: new Audio('voice/kya.wav'),
    kyo: new Audio('voice/kyo.wav'),
    kyu: new Audio('voice/kyu.wav'),
    ma: new Audio('voice/ma.wav'),
    me: new Audio('voice/me.wav'),
    mi: new Audio('voice/mi.wav'),
    mo: new Audio('voice/mo.wav'),
    mu: new Audio('voice/mu.wav'),
    mya: new Audio('voice/mya.wav'),
    myo: new Audio('voice/myo.wav'),
    myu: new Audio('voice/myu.wav'),
    n: new Audio('voice/n.wav'),
    na: new Audio('voice/na.wav'),
    ne: new Audio('voice/ne.wav'),
    ni: new Audio('voice/ni.wav'),
    no: new Audio('voice/no.wav'),
    nu: new Audio('voice/nu.wav'),
    nya: new Audio('voice/nya.wav'),
    nyo: new Audio('voice/nyo.wav'),
    nyu: new Audio('voice/nyu.wav'),
    o: new Audio('voice/o.wav'),
    pa: new Audio('voice/pa.wav'),
    pe: new Audio('voice/pe.wav'),
    pi: new Audio('voice/pi.wav'),
    po: new Audio('voice/po.wav'),
    pu: new Audio('voice/pu.wav'),
    pya: new Audio('voice/pya.wav'),
    pyo: new Audio('voice/pyo.wav'),
    pyu: new Audio('voice/pyu.wav'),
    ra: new Audio('voice/ra.wav'),
    re: new Audio('voice/re.wav'),
    ri: new Audio('voice/ri.wav'),
    rl: new Audio('voice/rl.wav'),
    ro: new Audio('voice/ro.wav'),
    ru: new Audio('voice/ru.wav'),
    rya: new Audio('voice/rya.wav'),
    rye: new Audio('voice/rye.wav'),
    ryo: new Audio('voice/ryo.wav'),
    ryu: new Audio('voice/ryu.wav'),
    sa: new Audio('voice/sa.wav'),
    se: new Audio('voice/se.wav'),
    sha: new Audio('voice/sha.wav'),
    she: new Audio('voice/she.wav'),
    shi: new Audio('voice/shi.wav'),
    sho: new Audio('voice/sho.wav'),
    shu: new Audio('voice/shu.wav'),
    si: new Audio('voice/si.wav'),
    so: new Audio('voice/so.wav'),
    su: new Audio('voice/su.wav'),
    ta: new Audio('voice/ta.wav'),
    te: new Audio('voice/te.wav'),
    ti: new Audio('voice/ti.wav'),
    to: new Audio('voice/to.wav'),
    tsa: new Audio('voice/tsa.wav'),
    tse: new Audio('voice/tse.wav'),
    tsi: new Audio('voice/tsi.wav'),
    tso: new Audio('voice/tso.wav'),
    tsu: new Audio('voice/tsu.wav'),
    tu: new Audio('voice/tu.wav'),
    u: new Audio('voice/u.wav'),
    va: new Audio('voice/va.wav'),
    ve: new Audio('voice/ve.wav'),
    vi: new Audio('voice/vi.wav'),
    vo: new Audio('voice/vo.wav'),
    vu: new Audio('voice/vu.wav'),
    wa: new Audio('voice/wa.wav'),
    we: new Audio('voice/we.wav'),
    wi: new Audio('voice/wi.wav'),
    wo: new Audio('voice/wo.wav'),
    wu: new Audio('voice/wu.wav'),
    ya: new Audio('voice/ya.wav'),
    ye: new Audio('voice/ye.wav'),
    yo: new Audio('voice/yo.wav'),
    yu: new Audio('voice/yu.wav'),
    za: new Audio('voice/za.wav'),
    ze: new Audio('voice/ze.wav'),
    zi: new Audio('voice/zi.wav'),
    zo: new Audio('voice/zo.wav'),
    zu: new Audio('voice/zu.wav'),
    zya: new Audio('voice/zya.wav'),
    zyo: new Audio('voice/zyo.wav'),
    zyu: new Audio('voice/zyu.wav'),
};

function sleep(milliseconds) {
  var start = new Date().getTime();
  for (var i = 0; i < 1e7; i++) {
    if ((new Date().getTime() - start) > milliseconds){
      break; // for times when im lazy about set timeouts
    }
  }
}

document.addEventListener("DOMContentLoaded", function () {
    console.log("DOM Content Loaded")
    setTimeout(() => {
        document.getElementById('thisthingsayingloadingorclicktopay').textContent = "Click to play"
        obarlaydissmissable = true; 
    }, 900)
});

document.getElementById('obarlay').addEventListener('click', () => {
    if (obarlaydissmissable){
        document.getElementById('obarlay').style.display="none"
    }
    if (!obarlaydissmissable){}
});

function makispritesanimation(){
    makisprite.src = "makispeak.png";
    makisprite.animate(
    [
        { transform: 'translateY(0px)'},
        { transform: 'translateY(-10px)'},
        { transform: 'translateY(0px)' },
    ],
    {
        duration: 400,
        easing: 'ease-out'
    }
    );
    document.getElementById('chibi').animate(
    [
        { transform: 'translateY(0px)' },
        { transform: 'translateY(-15px)' },
        { transform: 'translateY(0px)' },
    ],
    {
        duration: 400,
        easing: 'ease-out',
    }
);
};

function terminatorBrrrr(){
    makisprite.src = "maki.png";
    filesaredisabled = false;
}

document.getElementById('pretoolbar').animate(
    [
        { transform: "translateY(0px)"},
        { transform: "translateY(-2px)"},
        { transform: "translateY(0px)"},
    ],
    {
        duration: 1500,
        easing: 'ease-out',
        iterations: Infinity,
    }
)

document.getElementById('files').animate(
    [
        { transform: "translateY(0px)"},
        { transform: "translateY(-2px)"},
        { transform: "translateY(0px)"},
    ],
    {
        duration: 1500,
        easing: 'ease-out',
        iterations: Infinity,
    }
)

document.getElementById('chibi').addEventListener('click', () => {
    if (canTouch){
        sounds["fu"].play();
        canTouch = false;
        document.getElementById('chibi').src="smaller maki happy.png";
        document.getElementById('chibi').animate(
        [
            { transform: 'scale(1.0)' },
            { transform: 'scale(0.9)' },
            { transform: 'scale(1.0)' },
        ],
        {
            duration: 400,
            easing: 'ease-out',
        }
        );
        setTimeout(() => {
            document.getElementById('chibi').src="smaller maki.png";
            canTouch = true;
        }, 700)
    }
})

document.querySelectorAll('.buffon').forEach(el => {
    el.addEventListener('click', () => {
        if (!filesaredisabled){
        el.animate(
            [
                { transform: 'scale(1.0)' },
                { transform: 'scale(0.6)' },
                { transform: 'scale(1.0)' },
            ],
            {
                duration: 400,
                easing: 'ease-out',
            }
        )
        queuelings.push(el.textContent);
        var newnwenwenwe = document.getElementById('containerr').appendChild;
        newnwenwenwe.innerHTML=(el.textContent);
    }});
});

if (!new Date().getFullYear() == "2026"){document.getElementById('addDate').textContent=("(c) rassolnek 2026 - " + new Date().getFullYear());}else{console.log('Year still 2026')}

function playqueue(){
    if (queuelings.length>0){
    sounds[queuelings[0]].play();
    filesaredisabled = true;
    makispritesanimation();
    console.log("Started playing queue");
    console.log("Queue entries: "+queuelings.length);
    let numberincreasing = 1;

    while (!numberincreasing >= queuelings.length){
            sleep(500);
            var currentChan = sounds[queuelings[numberincreasing]];
            currentChan.play();
            makispritesanimation();
            console.log("numberincreasing value: "+numberincreasing);
            numberincreasing =+ 1;
            if (numberincreasing >= queuelings.length){
                makispritesanimation();
                terminatorBrrrr();
                break;
            }
    };
    } else {alert("No data in the queue.");};
}