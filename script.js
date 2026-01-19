// var h1 = document.querySelector('h1')

// h1.innerHTML = 'Pandit ViPin'
// h1.style.color = 'red'
// h1.addEventListener('keydown')

// BigInt.addEventListener('click',function(){
//     h1.innerHTML = 'I am Multiworkin man!'
//     h1.style.color = 'green'
//     h1.style.fontSize = '60px'
// })

// var h1 = document.getElementById('hero')
// h1.innerHTML = 'kon ho bhai'
// h1.style.color = 'green'
// h1.style.backgroundColor = 'pink'

// var h1 = document.querySelector('h1')
// var inc = document.querySelector('#inc')
// var dec = document.querySelector('#dec')

// var a = 0

// inc.addEventListener('click', function(){
//    a++
//    h1.innerHTML = a
// })

// dec.addEventListener('click', function(){
//    a--
//    h1.innerHTML = a
// })

// var h2 = document.querySelector('h2')

// h2.addEventListener('click', function() {
//   h2.innerHTML = 'Bdiya bhai 1no. Aap btao?'
//   h2.style.color = 'yellow'
//   h2.style.backgroundColor = 'black'

// })

// var bulb = document.querySelector("#bulb");
// var btn = document.querySelector("button");

// btn.addEventListener("click", function () {
//   bulb.classList.toggle("on");
// });

// var a = Math.floor(Math.random()*100)
// console.log(a);

// var box = document.querySelector("#box");
// var btn = document.querySelector("button");

// btn.addEventListener("click", function () {
//   var c1 = Math.floor(Math.random() * 256);
//   var c2 = Math.floor(Math.random() * 256);
//   var c3 = Math.floor(Math.random() * 256);
//   box.style.backgroundColor = `rgb(${c1},${c2},${c3})`;
//   box.innerHTML = `rgb(${c1},${c2},${c3})`
// });

// var arr = ['vinay','gagan','sahil', 'mohil']
// var btn = document.querySelector('button')

// btn.addEventListener('click', function(){
//    var a = Math.floor(Math.random()*arr.length)
//    console.log(arr[a]);

// })

// var arr = [
//   {
//     team: "CSK",
//     primary: "Yellow",
//     secondary: "blue",
//   },

//   {
//     team: "RCB",
//     primary: "red",
//     secondary: "black",
//   },
//   {
//     team: "MI",
//     primary: "blue",
//     secondary: "gold",
//   },
//   {
//     team: "KKR",
//     primary: "purple",
//     secondary: "gold",
//   },
// ];

// var btn = document.querySelector("button");
// var h1 = document.querySelector("h1");
// var main = document.querySelector("main");

// btn.addEventListener("click", function () {
//   var winner = arr[Math.floor(Math.random() * arr.length)];
//   h1.innerHTML = winner.team;
//   h1.style.backgroundColor = winner.secondary;
//   main.style.backgroundColor = winner.primary;
// });

// var btn = document.createElement('button')
// btn.innerHTML = 'Download!!'

// var main = document.querySelector('main')

// main.appendChild(btn)

// var btn = document.createElement('button')
// btn.innerHTML = 'Download'
// btn.style.backgroundColor = 'red'
// btn.style.color =  'white'

// var main = document.querySelector('main')
// main.appendChild(btn)

// btn.addEventListener('click', function(){
//   h1.innerHTML = 'Hello kaise ho!!'
//   console.log(h1);

// })

// var btn = document.createElement("button");
// btn.innerHTML = "Download";

// var main = document.querySelector("main");
// main.appendChild(btn);

// btn.addEventListener("click", function () {
//   var h1 = document.createElement("h1");
//   h1.innerHTML = "😊hello guys....!!";
//   main.appendChild(h1);
//   h1.style.color = "brown";
// });

// var main = document.querySelector("main");
// var btn = document.querySelector("button");

// var arr = [
//   "Vinay Upadhay",
//   "Sahil Sharma",
//   "Gagan Upadhyay",
//   "Mohil Kumar",
//   "Anish Upadhyay",
//   "Vipin Kumar",
// ];

// btn.addEventListener("click", function () {
//   var h2 = document.createElement("h2");

//   var x = Math.random()*80
//   var y = Math.random()*80
//   var rot = Math.random()*360
//    var scl = Math.random()*4
//    var c1 = Math.floor(Math.random()*256)
//    var c2 = Math.floor(Math.random()*256)
//    var c3 = Math.floor(Math.random()*256)
//   var num = Math.floor(Math.random() * arr.length);

//   h2.innerHTML = arr[num];
//   h2.style.position = "absolute";
//    h2.style.color = `rgb(${c1},${c2},${c3})`
//   h2.style.left = x+'%'
//   h2.style.top = y+'%'
//   h2.style.rotate = rot+'deg'
//   h2.style.scale = 'scl'

//   main.appendChild(h2);
// });

//setTimeout
// setTimeout(() => {
//   console.log("Hey Vinay How are you! No.1");
// }, 5000);

// setTimeout(function () {
//   console.log("Hey Vinay How are you! No.2");
// }, 4000);

// setTimeout(() => {
//   console.log("Hey Vinay How are you! No.3");
// }, 2000);

// var h1 = document.querySelector("h1");
// var btn = document.querySelector("button");

// btn.addEventListener("click", () => {
//   h1.innerHTML = "Changing user....";

//   setTimeout(() => {
//     h1.innerHTML = "Vinay Upadhyay";
//     h1.style.color = "darkgreen";
//     h1.style.backgroundColor = "skyblue";
//   }, 3000);
// });

// var num = 1;
// var a = 2;

// var int = setInterval(() => {
//   num += a;
//   console.log(num);
// }, 100);

// setTimeout(() => {
//   clearInterval(int);
// }, 5000);

// var grow = 0;
// var btn = document.querySelector("button");
// var h2 = document.querySelector("h2");
// var inner = document.querySelector(".inner");

// btn.addEventListener("click", () => {
//   btn.style.pointerEvents = "none";

//   var num = 50 + Math.floor(Math.random() * 50);
// console.log("Downloaded in", num / 10, "seconds");
//   var int = setInterval(() => {
//     grow++;
//     h2.innerHTML = grow + "%";
//     inner.style.width = grow + "%";
//   }, num);

//   setTimeout(() => {
//     clearInterval(int);
//     btn.innerHTML = "Downloaded😊";
//     btn.style.background = "gray";

//     btn.style.opacity = 0.5;
//   }, num * 100);

// });

// var img = document.querySelector("img");
// var like = document.querySelector("#like");

// img.addEventListener("dblclick", function () {
//   like.style.opacity = 1;
//   like.style.transform = "translate(-50%,-50%) scale(1) rotate(-0deg)";

//   setTimeout(() => {
//     console.log("chl gya...");
//     like.style.transform = "translate(-50%,-350%) scale(1) rotate(-60deg)";
//   }, 800);

//   setTimeout(() => {
//     like.style.opacity = 0;
//   }, 1000);
//   setTimeout(() => {
//     like.style.transform = "translate(-50%,-50%) scale(0) rotate(-60deg)";
//   }, 1200);
// });

// let arr = [10, 20, 30, 40, 50];
// let sum = 0;
// arr.forEach((vip) => {
//   sum += vip;
// });

// console.log(sum / arr.length);

const users = [
 
  {
    fullName: "Sophia Martinez",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    profession: "UI/UX Designer",
    description:
      "Designs clean, modern, and human-centered digital experiences.",
    tags: ["Figma", "UI Design", "UX Research"],
  },
  {
    fullName: "Daniel Smith",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    profession: "Backend Developer",
    description:
      "Specializes in scalable APIs and database-driven applications.",
    tags: ["Node.js", "Express", "MongoDB"],
  },
  {
    fullName: "Emily Chen",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    profession: "Digital Marketer",
    description: "Focused on SEO, content strategy, and brand growth.",
    tags: ["SEO", "Marketing", "Content"],
  },
  {
    fullName: "Michael Brown",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    profession: "Data Analyst",
    description:
      "Turns raw data into meaningful insights for business decisions.",
    tags: ["Python", "SQL", "Data Visualization"],
  },
];


sum = " ";

users.forEach((elem) => {
  sum += `  <div class="card">
            <img src="${elem.image}"
                alt="">
            <h1>${elem.fullName}</h1>
            <h3>${elem.profession}</h3>
            <p>${elem.description}</p>
        </div>
 `;
});

console.log(sum);

var main = document.querySelector("#main");

main.innerHTML = sum;
