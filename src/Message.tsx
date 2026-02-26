// pascalcasing
function Message(){
    // jsx:jsxmal this code will later be converted we no need to worry about it
    // it allows us to create dynamic content  
    
    let name = "rag";
    if(name)
    return <h1> hello {name} </h1>
    return <h1>hello world</h1>
}
 
export default Message 
