import { useState } from "react";

const initialItems = [
  { id: 1, description: "Passports", quantity: 2, packed: false },
  { id: 2, description: "Socks", quantity: 12, packed: false },
  { id: 2, description: "charger", quantity: 12, packed: true },
  { id: 2, description: "tel", quantity: 12, packed: true },
];



export default function App() {
  const [items, setItems] = useState(initialItems);

 const handleAddItem = (item) => {
    setItems((items) => [...items, item]);
    }

function handleDeleteItem(id) {
  setItems ((items)=>items.filter((item)=> item.id!==id))
}



    return (
      <>
        <Logo />
        <Form onAddItems={handleAddItem} />
        <PackList items={items} onDeleteItem={handleDeleteItem} />
        <Stats />
      </>
    );
 
}

function Logo() {
  return(
    <h1>Far Away</h1>
  )
}


function Form ({onAddItems}) {

const [description ,setDescription]=useState("")
const [quantity, setQuantity] = useState(1);

function handleSubmit(e){
  
  e.preventDefault()


if(!description) return;

    const newItem = { description, quantity, packed: false, id: Date.now() };
    console.log(newItem);
     onAddItems(newItem);

    setQuantity(1)
    setDescription("")
  }
  return (
      <form className="add-form" onSubmit={handleSubmit}>
        <h3> what do you need for your trip? </h3>

        <select value={quantity} onChange={(e)=>setQuantity(e.target.value)}>
        {Array.from ({length:20},(_,i)=>i+1).map((num)=>(
          <option value={num} key={num}>{num}</option>
        ))
         }
        </select>
        <input type="text" placeholder="item" 
        value={description} onChange={(e)=>{
        console.log(e.target.value);
        
        setDescription(e.target.value)
        }}/>
        <button>Add</button>
      </form>
    
  );
}





function PackList({ items, onDeleteItem }) {
  return (
    <div className="liist">
      <ul>
        {items.map((item) => (
          <Item item={item} onDeleteItem={onDeleteItem} key={item.id} />
        ))}
      </ul>
    </div>
  );
}
function Item({item}) {
  return (
    <li>
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {item.description}
        {item.quantity}
        {/* {item.koofi} */}
      </span>
      <button
        onClick={()=>{onDeleteItem}}
        // style={{ padding: "5px", marginLeft: "15px" }}
      >
        &times;
      </button>
    </li>
  );
}

function Stats() {
  return(
    <footer className="stats">
      <em>
      you have X items on your list , and already packed X (X%)
      </em>
    </footer>
  )
}
