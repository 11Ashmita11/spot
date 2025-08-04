
document.addEventListener('DOMContentLoaded',()=>{


console.log("WELCOME TO SPOTIFY");

let songIndex=0;//initially 0 song play hoga
let audioElem=new Audio('song/1.mp3');
let masterPlay=document.getElementById('masterPlay');
let myProgressBar=document.getElementById('myProgressBar');


let songs=[
    {songName:"dishoom-dishoom",filePath:"song/1.mp3",coverPath:"covers/1.jpg"},
    {songName:"dishoom-dishoom",filePath:"song/1.mp3",coverPath:"covers/1.jpg"},
    {songName:"dishoom-dishoom",filePath:"song/1.mp3",coverPath:"covers/1.jpg"},
    {songName:"dishoom-dishoom",filePath:"song/1.mp3",coverPath:"covers/1.jpg"},
    {songName:"dishoom-dishoom",filePath:"song/1.mp3",coverPath:"covers/1.jpg"}
    
];

masterPlay.addEventListener('click',()=>{
    if(audioElem.paused||audioElem.currentTime<=0){
        audioElem.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause')
    }
    
});




audioElem.addEventListener('timeupdate',()=>{
        console.log('timeupdate');

        
    });
});
