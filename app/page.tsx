import UserList from "@/components/UserList";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <h1 className="text-5xl font-bold text-center py-5">Staff Directory</h1>
      <UserList />
    </main>
  );
}
