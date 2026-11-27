import { useState } from "react";
import { useEffect,useMemo } from 'react';
import './styles/style.css';
function App(){
  const [number,setNumber] = useState(10);
  const [users,setUsers] = useState([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState(null);
  console.log("users ",users);
  const request = useMemo(()=>{
    console.log("Api call limit ",number);
     return fetch (`https://jsonplaceholder.typicode.com/posts?_limit=${number}`)
      .then((res=>{
        if(!res.ok) throw new Error (`HTTP status ${res.status}`)
        return res.json()
      }))
  },[number]);
  useEffect(()=>{
       let ignore = false;
      //  setLoading(true);
      //  setError(null);
       request
       .then((data)=>{if(!ignore) setUsers(data);})
       .catch((err)=> {if(!ignore) setError(err.meassage);})
       .finally(()=> {if(!ignore) setLoading(false);})

      return()=> {ignore=true}
  },[request]);

  function changeValue(e){
    console.log("change value");
    setNumber(e.target.value);
  }
    return(
      <>
         <input type="number" min="1" max="100" name={number} value={number} onChange={changeValue}/>
         <div className="display-container">
          {loading && <p>Loading...</p>}
          {error && <p>Error...</p>}
          {!loading && !error && (
          <ul>
            {users.map((data)=>
              <>
                <li key={data.id} className="item">{data.title}</li>
                <p>{data.body}</p>
              </>
            )}
          </ul>
          )}
         </div>
      </> 
    )
}
export default App;