// var arr1=[1,2,3,4,5]


// for(var i=0;i<arr1.length;i++){
//     console.log(arr1[i])
// }


// for(var j=arr1.length -1;j>=0;j--){
//     console.log(arr1[j])
// }

var sum=0
var count=0
for(k=0;k<arr1.length;k++){
    sum=sum+arr1[k]
    count++
}
console.log("Sum is ",sum)

var avg = sum/arr1.length
console.log("Avg is ",avg)
console.log("Number of values are: ",count)


console.log("Even number: ")
for(var m=0;m<arr1.length;m++){
    if (arr1[m]%2==0 ){
        console.log(arr1[m])

    }
}
console.log("Odd number: ")
for(var m=0;m<arr1.length;m++){
    if (arr1[m]%2!=0 ){
        console.log(arr1[m])

    }
}


console.log("Multiplier")
for(var l=0;l<arr1.length;l++){
    console.log(arr1[l]*2)
}
console.log("Squares")
for(var n=0;n<arr1.length;n++){
    console.log(arr1[n]*arr1[n])
}


var arr2=[2,3,7,5,6,9,3,11,0,1,33]
console.log("Numbers greater than 5: ")
for(var i=0;i<arr2.length;i++){
    if(arr2[i]>5){
        console.log(arr2[i])
    }
}
