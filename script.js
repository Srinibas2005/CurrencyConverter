const url = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const drop = document.querySelectorAll(".dropdown select")
const btn = document.querySelector("#btn")
const msg=document.querySelector(".info")
const from = document.querySelector(".from1 select")
const to = document.querySelector(".To1 select")

for (let sel of drop){
    for(let coun in countryList){
        let n = document.createElement("option");
        n.innerText=coun;
        n.value=coun;

        if(sel.name === "from" && coun==="USD"){
            n.selected="selected"
        }
        else if(sel.name === "to" && coun === "INR"){
            n.selected="selected"
        }
        sel.append(n)
    }
    sel.addEventListener("change",(e)=>{
        updateFlag(e.target)
    })
}

function updateFlag(e){
    let code=e.value;
    let cn = countryList[code]
    let ne=`https://flagsapi.com/${cn}/flat/64.png`
    let img = e.parentElement.querySelector("img")
    img.src=ne;
}

let update=async ()=>{
    let amtv = document.querySelector(".in input");
    let amt = amtv.value;
    if(amt === "" || amt<1){
        amt.value="1";
        amt.innerText=1;
    }
  const u = `${url}/${from.value.toLowerCase()}.json`;
  let res = await fetch(u);
  let data = await res.json();

  let rate = data[from.value.toLowerCase()][to.value.toLowerCase()];
  let final = (amt * rate).toFixed(2);

  msg.innerText = `${amt} ${from.value} = ${final} ${to.value}`;
}

btn.addEventListener("click",(e)=>{
    e.preventDefault()
    update()
})
window.addEventListener("load",()=>{
    update()
})
