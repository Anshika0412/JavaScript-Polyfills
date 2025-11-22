// Filter Polyfill

const arr = [1,2,3,4,5,6,7,8];

Array.prototype.myFilter = function(cb){
    const temp = [];

    for(let i = 0; i < this.length; i++ ){
        cb(this[i],i,this) && temp.push(this[i])
    }
    return temp;
}

const res = arr.myFilter(x => x % 2 === 0);

console.log(res);


