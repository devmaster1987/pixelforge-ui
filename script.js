// PixelForge UI Script


// Smooth Scroll

document.querySelectorAll("nav a").forEach(link=>{

    link.addEventListener("click",(e)=>{

        const target =
        document.querySelector(
            link.getAttribute("href")
        );


        if(target){

            e.preventDefault();

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});








// Navbar shadow on scroll

const navbar =
document.querySelector(".navbar");


window.addEventListener(
"scroll",
()=>{


if(window.scrollY > 50){

    navbar.style.boxShadow =
    "0 10px 40px rgba(0,0,0,.4)";

}

else{

    navbar.style.boxShadow="none";

}


});









// Component hover animation

const cards =
document.querySelectorAll(
".component-card"
);



cards.forEach(card=>{


card.addEventListener(
"mouseenter",
()=>{

card.style.transform =
"translateY(-10px) scale(1.02)";


});




card.addEventListener(
"mouseleave",
()=>{


card.style.transform =
"translateY(0) scale(1)";


});


});









// Scroll Reveal Animation


const observer =
new IntersectionObserver(
(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform=
"translateY(0)";

}


});


},
{
threshold:.15
}

);





document
.querySelectorAll(
".component-card,.feature,.stats div"
)
.forEach(item=>{


item.style.opacity="0";

item.style.transform=
"translateY(30px)";

item.style.transition=
"all .6s ease";


observer.observe(item);


});









// GitHub Stats (Replace username)

async function loadGithubStats(){


const username =
"your-github-username";



try{


const response =
await fetch(
`https://api.github.com/users/${username}`
);



const data =
await response.json();



console.log(
"Github Stats:",
data
);



}

catch(error){

console.log(
"Github API Error",
error
);


}


}



loadGithubStats();









// Mobile Menu


const nav =
document.querySelector("nav");



const menuBtn =
document.createElement("button");



menuBtn.innerHTML="☰";


menuBtn.className=
"mobile-menu";



document
.querySelector(".navbar")
.appendChild(menuBtn);




menuBtn.addEventListener(
"click",
()=>{


nav.classList.toggle(
"show"
);


});









// Button Click Actions


document
.querySelector(".primary")
.addEventListener(
"click",
()=>{


document
.querySelector("#components")
.scrollIntoView({

behavior:"smooth"

});


});




document
.querySelector(".secondary")
.addEventListener(
"click",
()=>{


window.open(
"https://github.com/",
"_blank"
);


});









// Simple Component Search Ready Function


function searchComponents(keyword){


const components =
document.querySelectorAll(
".component-card"
);



components.forEach(card=>{


const text =
card.innerText.toLowerCase();



if(
text.includes(
keyword.toLowerCase()
)
){


card.style.display="block";


}

else{


card.style.display="none";


}


});


}



console.log(
"⚡ PixelForge UI Loaded Successfully"
);