// Reduce Polyfill

const arr = [1,2,3,4,5];

Array.prototype.myReduce = function(cb,initialVal){
    let acc = initialVal;

    for(let i = 0; i <this.length; i++ ){
        acc = acc ? cb(acc,this[i],i,this) : this[i]
    }
    return acc;
}

const res = arr.myReduce((acc,curr)=> acc = acc + curr ,0 );

console.log(res);



