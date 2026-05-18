import React from 'react'
import Grandchild from './grandchild.jsx'

function Child(){
    
    return(
        <div style={{padding: '10px',border: '2px solid blue'}}>
            <h3> Child Context </h3>
           <Grandchild/>
        
        </div>
    )
}
export default Child