const serialContainer = document.getElementById("serial")
const namesContainer = document.getElementById("names")
const deptContainer = document.getElementById("dept")

const serialArr = []
const nameArr = []
const deptArr = []
const StorageKey = "items"

function renderMembers(){
    serialContainer.innerHTML = ""
    namesContainer.innerHTML = ""
    deptContainer.innerHTML = ""

    for(const[idx, serial] of Object.entries(serialArr)){
        const serialBox = document.createElement("div")
        serialBox.style.borderBottom = "1px solid #DCB062"

        const serialNo = document.createElement("p")
        serialNo.textContent = Number(idx) + 1
        serialNo.classList.add("para")

        serialBox.appendChild(serialNo)
        serialContainer.appendChild(serialBox)
    }

    for(const [idx, name] of Object.entries(nameArr)){
        const nameBox = document.createElement("div")
        nameBox.style.borderBottom = "1px solid #DCB062"

        const names = document.createElement("p")
        names.textContent = name;
        names.classList.add("para")

        nameBox.appendChild(names)
        namesContainer.appendChild(nameBox)
    }

    for(const[idx, dept] of Object.entries(deptArr)){
        const deptBox = document.createElement("div")
        deptBox.style.borderBottom = "1px solid #DCB062"

        const depts = document.createElement("p")
        depts.textContent = dept
        depts.classList.add("para")

        deptBox.appendChild(depts)
        deptContainer.appendChild(deptBox)
    }
}

function loadMemberNames(){
    const oldMembersNames = localStorage.getItem(StorageKey)
    if(oldMembersNames) nameArr = JSON.parse(oldMembersNames)
}

function loadMemberDept(){
    const oldMembersDept = localStorage.getItem(StorageKey)
    if(oldMembersDept) deptArr = JSON.parse(oldMembersDept)
}


const addMemberBtn = document.getElementById("addMemberBtn")

addMemberBtn.addEventListener("click", (e) =>{
    e.preventDefault()
    addMember()
})

function addMember(){
    const nameInput = document.getElementById("nameInput")
    const deptInput = document.getElementById("deptInput")
    const nameValue = nameInput.value;
    const deptValue = deptInput.value;
    
    if(!nameValue || !deptValue){
        alert("Please fill all fields")
        return
    }

    nameArr.push(nameValue)
    serialArr.push(nameValue)
    deptArr.push(deptValue)

    nameInput.value = ""
    deptInput.value = ""

    renderMembers()
    console.log(nameArr)
    console.log(deptArr)
}


const inputSection = document.getElementById("inputs")
inputSection.style.display = "none"

const closeBtn = document.getElementById('close')
const main = document.getElementById("main")

closeBtn.addEventListener("click", () => {
    inputSection.style.display = "none"
    inputSection.classList.add("closeModal")
    inputSection.classList.remove("showModal")
    main.style.filter = "brightness(100%)"
});

function showModal(){
    inputSection.style.display = "block"
    inputSection.classList.add("showModal")
    inputSection.classList.remove("closeModal")
    main.style.filter = "brightness(80%)"
}