const cl = console.log;

function hrCall () {
    setTimeout (() => {
        let error = Math.random() > .2 ? false : true;
        if(!error){
            cl(`Candidate is shortListed for 1st round !!!`);
            firstTechinter();
        }else{
            cl(`Looking for another candidate !!!`);
        }
    },3000)
}


function firstTechinter () {
    setTimeout (() => {
        let error = Math.random() > .5 ? false : true;
        if(!error){
            cl(`candidate is shortlisted for 2nd round !!!`);
            secTechinter();
        }else{
            cl(`candidate is poor in basic !!!`);
        }

    },2500)
}

function secTechinter () {
    setTimeout (() => {
        let error = Math.random() > .5 ? false  : true;
        if(!error){
            cl(`candidate is shortlisted for 3rd round !!!`);
            mlRound();
        }else{
            cl(`candidate is struggling to write code !!!`);
        }
    },2000)
}

function mlRound () {
    setTimeout (() => {
        let error = Math.random() > .5 ? false : true;
        if(!error) {
            cl(`candidate is selected for given profile!!!`);
            hrCallSalary();
        }else{
            cl(`candidate is unable to explain their roles & responsibilities in their last project !!!!`);
        }
    },1500)
}

function hrCallSalary () {
    setTimeout(() => {
        let error = Math.random() > .5 ? false : true;
        if(!error){
            cl(`congratulations !!!`);
        }else{
            cl(`denied !!!`);
        }
    })
}
hrCall();
