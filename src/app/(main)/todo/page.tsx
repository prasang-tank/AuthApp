'use client';

import { Button } from "@/components/ui/button";
import { HiDotsVertical } from "react-icons/hi";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PencilIcon, ShareIcon, TrashIcon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Link from "next/link";
import axios from "axios";
import { useEffect, useState } from "react";

export type TTodo={
  id: number
  title: string;
}
export default function Todo() {
  const [todos,setTodos] = useState<TTodo[]>([]);

  const getTodos = ()=>{
    axios.get('https://jsonplaceholder.typicode.com/todos').then((resp)=>{
      console.log('Data',resp.data)
      setTodos(resp.data);
    }).catch((error)=>{
      console.log('Error',error)
      alert('Something went wrong!!')
    })
  }


  useEffect(()=>{
    getTodos();
  },[])

  return (
    <div>
      <div className=" flex  justify-between">
        <h1>Todo app</h1>
        <Dialog>
          <DialogTrigger>
            <Button>Add todo</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Todo</DialogTitle>
              <input type="text" className="border-black " />
              <div className="flex justify-between">
                <Button>Cancel</Button>
                <Button>Submit</Button>
              </div>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>

      <ul className="py-2 space-y-2">
        {/* /list of todos */}
        <div className="flex justify-between flex-col">

      {todos.map((todo)=>{
       return (
        <div className="flex justify-between">
           <Link href={`/todo/${todo.id}`}>
             <li>{todo.id} - {todo.title} -{todo.completed}</li>
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <HiDotsVertical />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <PencilIcon />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <ShareIcon />
                  View
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
       )
      })}
        </div>

      </ul>
    </div>
  );
}
