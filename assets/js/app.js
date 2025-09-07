  let cl= console.log;
const spinner = document.getElementById('spinner')
 const snackbar =(masg, icon)=>{
  swal.fire({
    title:masg,
    icon:icon,
    timer:1500
  })
 }


const hrCall = ()=>{
  return new Promise((resolve, reject)=>{
     setTimeout(()=>{
    let err = Math.random() >= .3 ? false : true;
    if(!err){
     resolve('Candidate is shortlisted for 1st techRound !!!')
    }else{
    reject('Profile does not match', 'error')
    }
  }, 1500)
  })
 
}

const firstTechInter =()=>{
  return new Promise((resolve, reject)=>{
      setTimeout(()=>{
    let err = Math.random() >= .3 ? false : true;
    if(!err){
     resolve('Candidate is shortlisted for 2nd techRound !!!')
      
    }else{
      reject('candidate is not good in basics', 'error')
    }
  }, 1200)
  })

}

const secondTechInter =()=>{
  return new Promise((resolve, reject)=>{
     setTimeout(()=>{
    let err = Math.random() >= .3 ? false : true;
    if(!err){
    resolve('Candidate is shortlisted for mlRound !!!')
     
    }else{
      reject('candidate is struglling to write code', 'error')
    }
  }, 1000)
  })
  
}

const mlRound =()=>{
  return new Promise((resolve, reject)=>{
      setTimeout(()=>{
    let err = Math.random() >= .3 ? false : true;
    if(!err){
   resolve('Candidate is selected for given profile !!!', 'success')
    }else{
      reject('candidate is not able to explain privious project', 'error')
    }
  }, 800)
  })
  
}

const interview = async ()=>{
   spinner.classList.remove('d-none')
   try{
    let res = await hrCall() 
    cl(res)
     res = await firstTechInter() 
    cl(res)
     res = await secondTechInter() 
    cl(res)
    res = await mlRound() 
    snackbar(res,'success');
   }catch(err){
    snackbar(err, 'error')
   }finally{
    spinner.classList.add('d-none')
   }
}
interview()