'use client'
interface User{
  id: number;
  name: string;
  email?: string;
  
}
export default function Home() {
  const my_name:string = 'Obed'
  
  const age:number=123
  const isAdmin:boolean=true
  function greet(name:string){
    console.log( ` Hello, ${name}`)
  }
  const user:User={
    id: 1,
    name: "Alice",
    email: 'xyz@smart.dev'
  }

  const gender: unknown ="Male"

  return (
    <div>
      <p>Hello This is My App</p>
      <button onClick={()=>greet('Patrick')}>Say My Name</button>
      <h1>My name is {my_name} and my age is {age}</h1>
      <h1>Am i Admin {isAdmin}</h1>

      <div>My USer Data</div>
      <ol>
        <li>{user.id}</li>
        <li>{user.name}</li>
        <li>{user.email}</li>
      </ol>
    </div>
  )
}