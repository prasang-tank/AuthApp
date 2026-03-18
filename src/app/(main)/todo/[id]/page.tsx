
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import axios from "axios";

export default async function TodoPage({params}) {
  const data = await params;
  console.log(data)

  const res = await axios.get(`https://jsonplaceholder.typicode.com/todos/${data.id}`);
  const todo = res.data;
  console.log("Todo", todo)
  return (
    <div>
      <h1 className="text-center text-xl font-sans underline mb-2">
        Todo view
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>
            <p className="text-xl font-bold text-black">{todo.title}</p>
          </CardTitle>
          <CardDescription></CardDescription>
        </CardHeader>
        <CardContent>
          <p>Task:{todo.completed ? "completed" : "in-completed"} </p>
        </CardContent>
      </Card>
    </div>
  );
}
