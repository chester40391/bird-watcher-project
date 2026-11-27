'use strict';
const $=id=>document.getElementById(id);
let queue=[],current=-1,seen=new Set();
function refill(){
 queue=Array.from({length:BIRDS.length},(_,i)=>i);
 for(let i=queue.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]];}
 if(queue.length>1&&queue[queue.length-1]===current){[queue[0],queue[queue.length-1]]=[queue[queue.length-1],queue[0]];}
}
function nextBird(){
 if(!queue.length)refill();
 current=queue.pop();seen.add(current);const b=BIRDS[current];
 $('bird-image').src=b.image;$('bird-image').alt=b.name;
 $('name').textContent=b.name;$('kind').textContent=b.kind;
 $('description').textContent=b.description;$('habitat').textContent=b.habitat;
 $('credit').href=b.source;$('credit').title=b.credit+' — '+b.license;
 $('credit').textContent='Photo: '+b.credit+' · '+b.license;
 $('learn').href=b.learn;
 $('count').textContent=seen.size+' of '+BIRDS.length+' species discovered';
}
$('next').addEventListener('click',nextBird);nextBird();
