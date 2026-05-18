import React,{useContext} from 'react';
import Child from './child.jsx'
import UserContext from './usercontext.jsx'

function Parent(){
    const user = useContext(UserContext)
    return(
        <div style={{padding: '10px',border: '2px solid red',width:'350px',
margin:'10px auto'}}>
            <h3>Parent Context {user}</h3>
            <Child/>
        </div>
    )
}
export default Parent