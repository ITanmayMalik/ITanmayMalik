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
  const digits=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,6)
  const route=shuffle(stations.map((_,i)=>i)).slice(0,3)
  const code=route.map(i=>digits[i]).join('')
  const clues=route.map((s,i)=>(i+1)+'. '+stations[s][5]).join('\n')
  const dial=stations.map(([name,desc,cta,url,repo],i)=>
    panel(name,desc+'\n\n**Signal digit** `'+digits[i]+'` · ['+cta+']('+url+') · [Source](https://github.com/ITanmayMalik/'+repo+')')
  ).join('\n\n')
  const choices=shuffle([code,code[1]+code[0]+code[2],code[0]+code[2]+code[1]])
  const endings=choices.map(choice=>{
    const body=choice===code
      ? '**You’re live!** The midnight broadcast is on the air.\n\n'+route.map(i=>stations[i][0]).join(' → ')+'\n\n**Three visits** · Perfect reception\n\n**Four to six visits** · Signal found'
      : '**Static.** '+(choice[0]===code[0]?'Your first digit is right. Check the order of the last two clues.':'Your last digit is right. Check the order of the first two clues.')
    return panel(choice.slice(0,2)+'.'+choice[2]+' FM',body)
  }).join('\n\n')
  return ['### 01 / Pick up the clues',clues,'### 02 / Tune in',dial,'### 03 / Choose your frequency','For example, 4, 2 and 7 would give you **42.7 FM**.',endings,'A new puzzle airs every Sunday.'].join('\n\n')
}
