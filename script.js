
function longestHotStreak(temps, limit) {

let streak = 0 ;
let oldStreak  = 0 ;

for (let temp of temps) {

if (temp >= limit) {
    streak++
}else if (temp < limit) {
    streak = 0
}else{
    streak = 0
}

if (streak > oldStreak) {
    oldStreak = streak
}



}
console.log( "Last Streak" , streak);
console.log( "High Streak" ,oldStreak);

return oldStreak

}

console.log(longestHotStreak([40, 41, 42, 30, 44 , 100], 40));
