function addnumbers(a,b)
{
    console.log(a+b);
    return a+b;
}

addnumbers(5,10);

function validatestatuscode(statuscode)
{
   if(statuscode>=200 && statuscode<=300)
    {
        console.log("Status code is valid");
    }
    else
    {
        console.log("Status code is invalid");
    }
}

const statuscode = function getstatuscode (Enteredstatuscode)
{
    if(Enteredstatuscode>=500 && Enteredstatuscode<=1000)
    {
        console.log("Status code is above 500 and less than 1000");
    }

    else 
    {
        console.log("status code is invalid");  
    }
}

validatestatuscode(200);
statuscode(6100);
console.log(statuscode);

const validates


