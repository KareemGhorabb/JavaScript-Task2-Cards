const teamMembers =[
    {id:1 , name: "Kareem Ghorab", role:"Full Stack", image:"https://i.pravatar.cc/150?img=1"},
    {id:2 , name: "Laila Kareem", role:"React Frontend Developer", image:"https://i.pravatar.cc/150?img=2"},
    {id:3 , name: "Mohamed Elsayed", role:".Net Developer", image:"https://i.pravatar.cc/150?img=3"},
    {id:4 , name: "Sara Ahmed", role:"UI/UX Designer", image:"https://i.pravatar.cc/150?img=2"}
]

const cardContainer = document.getElementById("cardContainer");
const themeToggleBtn = document.getElementById("themeToggle");



themeToggleBtn.addEventListener("click", ()=>{
    document.body.classList.toggle("dark")
})



