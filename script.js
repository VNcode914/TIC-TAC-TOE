let boxes=document.querySelectorAll(".btn");//It selects all the buttons and stores them in the container named Boxes. That container is actually an array because when you print boxes, it returns an array-like structure which has all the buttons within it. The boxes variable is actually an array which stores all the buttons. 
console.log(boxes);
let resetbtn=document.querySelector(".reset");
let turno=true;
const winningPattern=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];


boxes.forEach((box) => {
    box.addEventListener("click",()=>{
    if(turno===true){
        box.innerText="X";
        
        turno=false;
    }       
    else{
        box.innerText="O";
        turno=true;
    }
    box.disabled=true;
    checkwinner();
    });

});

const checkwinner=()=>{
    for (let i of winningPattern){
        let p1=boxes[i[0]].innerText;
        let p2=boxes[i[1]].innerText;
        let p3=boxes[i[2]].innerText;
        if(p1!="" && p1===p2 && p2===p3){
            let winner=document.querySelector("p");
            winner.style.visibility="visible";
            winner.style.fontSize="1rem";
            winner.innerText=`Winner is ${p1}`;
            disableBoxes();
            return;
        }
        

    };
   
};
resetbtn.addEventListener("click",()=>{
    let winner=document.querySelector("p");
    winner.style.visibility="hidden";
    winner.style.fontSize="0rem";
    turno=true;
    boxes.forEach((box)=>{
        box.innerText="";
        box.disabled=false;
    });
});

const disableBoxes=()=>{
    boxes.forEach((box)=>{
        box.disabled=true;
    });
};