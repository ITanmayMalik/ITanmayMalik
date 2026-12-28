const stations=[
 ['The NOX Projects','The company I founded in Alberta brings together NOX Studio, NOX Archive and NOX Afterhours. Its website introduces each venture and connects visitors with the right team.','Meet the company','https://thenoxprojects.com/','TheNOXProjects','Find the home of all three NOX ventures.'],
 ['NOX Studio','My design and software studio creates brand identities, websites, mobile apps and custom tools for businesses. The portfolio includes interactive previews.','Browse the portfolio','https://www.noxstdio.com/portfolio','NOXStudio','Find the team that can design a logo and build a website to match.'],
 ['NOX Archive','A workspace for individuals and teams on Android and the web. Keep documents, task boards, calendars and conversations together, from the first idea to the end of a sprint.','Tour the workspace','https://noxarchive.ca/overview/','NOXArchive','Find the workspace where a team can plan a sprint and chat about it.'],
 ['NOX Afterhours','My independent Calgary streetwear and activewear label releases limited collections. Shoppers can follow upcoming drops, join a waitlist and get restock alerts.','Visit the label','https://www.noxafterhours.com/','NOXAfterhours','Find the label that sends an alert when a limited piece returns.'],
 ['Olive Branch','A personal safety app for people experiencing domestic violence. It brings together safety planning, trusted contacts and private messaging across Android, Wear OS and the web.','Take the guided tour','https://yourolivebranch.ca/tour/','OliveBranch','Find the app for making a personal safety plan with trusted contacts.'],
 ['Tan’s Fitness App','An Android workout coach for women in perimenopause and postmenopause. Animated demonstrations and guidance in English and Hinglish accompany a weekly plan tailored to your time, equipment and movement preferences.','Explore the app','https://github.com/ITanmayMalik/TansFitnessApp#readme','TansFitnessApp','Find the coach that guides home workouts in English and Hinglish.']
]
const panel=(title,body)=>`<details>
<summary><strong>${title}</strong></summary>

${body}

</details>`


// Fixed-width screens keep the radio and each station readable on GitHub.
const screen=lines=>['~~~',...lines,'~~~'].join('\n')
const pad=n=>String(n).padStart(2,'0')
const frame=(left,body,right,width=50)=>left+body.padEnd(width)+right
const receiver=(date,needle)=>screen([
  '                                           o',
  '                                         .\'',
  '           ____________________        .\'',
  '          /  _________________  \\     .\'',
  '  _______/__/_________________\\__\\__./___________',
  ' /_______________________________________________\\',
  '|                                                 |',
  '|   .:::::::::.    +---------------------------+  |',
  '|  :::::::::::::   | N O X   R A D I O   /  FM |  |',
  '| ::.:::::::::.::  | 88   92   96   100   108  |  |',
  '| :::.:::::::.:::  | '+('|||||||||||||||||||||||'.split('').map((v,i)=>i===needle?'^':i%5?'.':v).join(''))+'   |  |',
  '| ::.:::::::::.::  +---------------------------+  |',
  '|  :::::::::::::     ___     [ _ _ . _ ]   ___    |',
  '|   \':::::::::\'     ( / )                 ( \\ )   |',
  '|                    ---    [ SCAN  >> ]   ---    |',
  '|   TM  /  06        VOL                  TUNE    |',
  '|_________________________________________________|',
  '    |___|                                   |___|',
  '',
  '  NIGHT SHIFT    /    '+date+'    /    06 CH'
])
const art=[
 ['HQ','City lights','+','-',[
 '        /\\','   _   /::\\    _','  |#|  |[]|  _|#|',' _|#|__|[]|_|#|#|','|#|#|##|[]|#|#|#|','|_|_|__|__|_|_|_|','~~~~ CITY GRID ~~~~']],
 ['UX','Design desk','+','=',[
 '.----------------.','| o o o  STUDIO  |','|----------------|','|  /\\   []    \\  |','| /__\\  ==     \\>|','\'-------++-------\'','      __||__']],
 ['DB','The stacks','[','-',[
 '  ___     _____',' /__/|   /____/|','| A ||  | NOX ||','| R ||  |-----||','| C ||  |  o  ||','|___|/  |_____|/','=================']],
 ['AH','Night drop','/','/',[
 '    __/\\__','   /  __  \\','  /__/  \\__\\',' /   NOX.   \\','/__/|    |\\__\\','    | [_]|','    |____|']],
 ['OB','Olive grove','*','.',[
 '           __','     __   /_/','    /_/  /','        /  __','   ___ /  /_/','   \\__\\--/','     /']],
 ['FIT','Pulse check','|','=',[
 '       /\\','  ____/  \\__/\\___','          \\/','  _ _        _ _',' | | |======| | |',' |_|_|      |_|_|','']]
]
const lcd=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111']
function station(i,digit) {
  const [call,scene,edge,ink,lines]=art[i]
  const border=edge+ink.repeat(44)+edge
  const right=['SIGNAL  /  '+call,...Array.from({length:5},(_,j)=>
    '   '+[...lcd[digit].slice(3*j,3*j+3)].map(x=>x==='1'?'##':'  ').join(' ')), 'DIGIT  [ '+digit+' ]']
  return screen([border,...lines.map((l,j)=>frame(edge,'  '+l.padEnd(21)+' |   '+right[j],edge,44)),border])
}
const fm=code=>code.slice(0,2)+'.'+code[2]+' FM'
export function broadcast(sunday){
  let seed=Math.floor(Date.parse(sunday)/604800000)+173
  function shuffle(values){
    const copy=[...values]
    for(let i=copy.length-1;i>0;i--){
      seed=seed*16807%2147483647
      const j=seed%(i+1)
      const tmp=copy[i];copy[i]=copy[j];copy[j]=tmp
    }
    return copy
  }
  const route=shuffle(stations.map((_,i)=>i)).slice(0,3)
  const digits=shuffle([1,2,3,4,5,6,7,8]).slice(0,6)
  digits[route[0]]=9
  const code=route.map(i=>digits[i]).join('')
  const clues=route.map((s,i)=>'**'+['A','B','C'][i]+'** · '+stations[s][5]).join('\n\n')
  const dial=stations.map(([name,desc,cta,url,repo],i)=>
    panel('CH '+pad(i+1)+'  /  '+name+'  —  '+art[i][1],
      station(i,digits[i])+'\n\n'+desc+'\n\n['+cta+']('+url+') · [Source](https://github.com/ITanmayMalik/'+repo+')')
  ).join('\n\n')
  const spare=digits.filter((_,i)=>!route.includes(i))
  const choices=shuffle([code,code[0]+code[2]+code[1],code[0]+spare[0]+code[2],code.slice(0,2)+spare[1]])
  const endings=choices.map((choice,i)=>{
    const wrong=[...choice].flatMap((v,k)=>v===code[k]?[]:['ABC'[k]])
    const body=!wrong.length
      ? screen(['+---------------------------------------+','|    * * *     O N   A I R     * * *    |','|  ~~_/\\_/\\___   '+fm(code)+'   ___/\\_/\\_~~  |','|       SIGNAL  [##########]  100%      |','+---------------------------------------+'])+
        '\n\n**Broadcast unlocked.** '+route.map(i=>stations[i][0]).join(' → ')+
        '\n\n**3 visits** · Perfect reception\n\n**4–6 visits** · Signal found'+
        '\n\n'+panel('Bonus track / Find the hidden station','Add the three digits from the stations outside your route. Choose the matching cassette.\n\n'+bonus(spare))
      : screen(['  ~:..:/~/.:~:...:~/~:..:/~/.:~:...:','     STATIC   //   '+(3-wrong.length)+' OF 3 LOCKED','  .:/~:..:/~/.:~:...:~/~:..:/~/.:~:'])+
        '\n\nRecheck '+(wrong.length===1?'clue ':'clues ')+wrong.join(' and ')+', then try another preset.'
    return panel('['+'ABCD'[i]+']   '+fm(choice),body)
  }).join('\n\n')
  function bonus(rest){
    const sum=rest.reduce((a,b)=>a+b,0)
    return shuffle([sum-1,sum,sum+1]).map(n=>panel('Tape '+pad(n),n===sum?
      screen([' .----------------------------.',' |  SIDE B     NIGHT OPERATOR |',' |    (O)==============(O)    |',' |_____/________________\\_____|'])+'\n\n**All six stations collected.** [Explore the NOX portfolio](https://www.noxstdio.com/portfolio).':'Tape hiss. Check the three unused stations again.')).join('\n\n')
  }
  return [receiver(sunday,Number(code[1])+4),
    '**Mission** · Find the midnight broadcast in three station visits. Read the clues, open a channel and collect its signal digit. Keep the digits in clue order to tune the radio.',
    '### 01 / Decode the transmission',clues,'### 02 / Scan the stations',dial,'### 03 / Lock the frequency',
    'Dial `A B . C` using your three digits. Open a preset to check your signal. A bonus tape is hidden inside the winning preset.',endings,
    'A new transmission arrives every Sunday.'].join('\n\n')
}
