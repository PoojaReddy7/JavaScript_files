var arr=[10,12,18,40,50]

function fun(){
    for(i=0;i<arr.length;i++){
        
        if(arr[i]+arr[i+1]==30){
            console.log(i+","+(i+1));  
            break;          
        }
    }
}
    console.log(fun());
    



