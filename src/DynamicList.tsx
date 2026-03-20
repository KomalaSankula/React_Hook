import { useState } from "react";

const DynamicList = () => {
  const [item, setItem] = useState("");
  const [list, setList] = useState<string[]>([]);

 
  const addItem = () => {
    if (item.trim() !== "") {
      setList([...list, item]); 
      setItem("");
    }
  };

 
  const deleteItem = (index: number) => {
    const newList = list.filter((_, i) => i !== index);
    setList(newList);
  };

  return (
    <div style={{ margin: "20px" }}>
      <h2>Dynamic List</h2>

    
      <input type="text" placeholder="Enter item" value={item} onChange={(e) => setItem(e.target.value)}/>

      <button onClick={addItem}>Add</button>

    
      <ul>
        {list.map((val, index) => (<li key={index}> {val} <button
        onClick={() => deleteItem(index)}
              style={{ marginLeft: "10px" }}  >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DynamicList;