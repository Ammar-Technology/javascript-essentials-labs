// Global scope
var globalVar = "I'm a global variable";
let globalLet = "I'm also global, but scoped with let";
const globalConst = "I'm a global constant";


{
// Block scope
var blockVar = "I'm a block-scoped var";
let blockLet = "I'm a block-scoped let";
const blockConst = "I'm a block-scoped const";
}


console.log(globalVar);
console.log(globalLet);
console.log(globalConst);


//Block Scope
// console.log(blockVar);
// console.log(blockLet);


function show(){
    var functionVar = "I'm a block-scoped var";
    let functionLet = "I'm a block-scoped let";
    const functionConst = "I'm a block-scoped const";
    }
    show();
    
    // console.log(functionVar); // Throws ReferenceError
    // console.log(functionLet); // Throws ReferenceError
    // console.log(functionConst); // Throws ReferenceError
    
// ==========================================
// Practice Task: Block Scope & Reassignment
// ==========================================

{
    let taskLet = "Initial let value";
    const taskConst = "Initial const value";
    var taskVar = "Initial var value";
  
    taskLet = "Reassigned let inside block";
    console.log("Inside block - taskLet:", taskLet); 
    
    taskVar = "Reassigned var inside block";
    console.log("Inside block - taskVar:", taskVar); 
    
   
  }
  
  
  taskVar = "Reassigned var outside block";
  console.log("Outside block - taskVar:", taskVar); 
  