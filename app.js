 let url = 'http://universities.hipolabs.com/search?name=';

let btn = document.querySelector("button")
btn.addEventListener("click", async ()=>{
    let inp = document.querySelector("input").value;
    let ul = document.querySelector("#ul")
    ul.innerHTML = '';

// uni(inp);

let col = await uni();
for(c of col){
    console.log(c['state-province']);
    if(c['state-province']===inp){
        let li = document.createElement("li");
        // li.innerText ='';
        let text = c.name;
        li.innerText = text;
        ul.appendChild(li)
      
        
    }
    
}
// document.querySelector("input").value ='';


})
// function show(col){
// for(c of col){
//     console.log(c['state-province']);
//     if(c['state-province']===inp){
//         console.log("it is under if",c.name);
        
//     }else{
//         console.log("Pkease recheck");
        
//     }
    
// }
// }
let uni=async () => {
    try {
        let res= await axios.get(url+"india");
        // let st = 
        // console.log(res.data[3]['state-province']);
        // console.log(res.data[3]);
        // console.log("main",res.data);
        
        return res.data
        
    } catch (error) {
        // console.log(error);
        
       return [];
        
    }


}
