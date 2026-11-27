import { useState } from "react";
import { useEffect } from 'react';
import './styles/App.css';
function App(){
  const [number,setNumber] = useState(10);
  const [users,setUsers] = useState([]);
  console.log("users ",users);
  useEffect(()=>{
    async function fetchData(){
        const response = await fetch (`https://jsonplaceholder.typicode.com/posts`);
        if(!response.ok) throw new Error(`Http status ${response.status}`);
        const data = await response.json();
        console.log("data ",data);
        console.log("counter");
        setUsers(data);
    }
     fetchData();
  },[number]);

  function changeValue(e){
    console.log("change value");
    setNumber(e.target.value);
  }
    return(
      <>
         <input type="number" name={number} value={number} onChange={changeValue}/>
         <div className="display-container">
          <ul>
          {
            users.map((data)=>
              <>
                <li key={data.title} className="item">{data.title}</li>
                <p>{data.body}</p>
              </>
              )
          }
          </ul>
         </div>
      </> 
    )
}
export default App;

