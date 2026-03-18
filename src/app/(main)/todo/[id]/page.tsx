"use client"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useParams } from "next/navigation";
export default function Todo() {
    const params=useParams()
  return (
    <div>
      <h1>Todo view</h1>
      <Card>
        <CardHeader>
          <CardTitle>Subjects {params.id}</CardTitle>
          <CardDescription>Here are some subjects</CardDescription>
          
        </CardHeader>
        <CardContent>
          <p>Science</p>
        </CardContent>
      </Card>
    </div>
  );
}
