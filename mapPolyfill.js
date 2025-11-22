// Map Polyfill

const arr = [1,2,3,4,5];

Array.prototype.myMap = function(cb){
    const temp = [];

    for(let i = 0; i< this.length; i++){
        temp.push(cb(this[i],i,this))
    }
    return temp;
}

const res = arr.myMap(x => x * 10 );

console.log(res);







