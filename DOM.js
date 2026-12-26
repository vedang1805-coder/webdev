// let heading = document.querySelector("h2")
// heading.innerText = heading.innerText + " from  Apana college"

// let boxes = document.querySelector(".box");
// boxes[0].innerText = "new div 1";
// let value = document.querySelector("div")
// let val = value.getAttribute("id")
// let n = document.querySelector("p")
// let name = n.getAttribute("class")
// console.log(name)
// let Btn = document.createElement("button");
// let b = Btn.innerText = ("Click Me!!")

// let div = document.querySelector("div")
// div.after(Btn);

// let new_headings = document.createElement("h3");
// new_headings.innerText = "helooooooooo dr DOOM!!!!!!!"

// let new_heading = document.querySelector("div")
// new_heading.append(new_headings)


// let btn = document.createElement("button");
// btn.innerText = "Click Me!!!!!!!!!!"

// // let color = document.querySelector();
// btn.style.background = "red";
// btn.style.color = "white";

// document.querySelector("body").prepend(btn)

// let para = document.querySelector("p");
// para.classList.add("newClass");
// let div = document.querySelector("div");
// div.onmouseover = () => {
//     console.log("HIIIIIIIIIIIIIIDHBHDHJHJBHJD");
    
// }
let modBtn = document.querySelector("#mode")
let currMode = "light";
modBtn.addEventListener("click", () =>{
    if (currMode === "light"){
        currMode = "dark";
        document.querySelector("body").style.backgroundColor = "black"
    }else{
        currMode = "light"
        document.querySelector("body").style.backgroundColor = "white"
    }
    console.log(currMode);
});
















