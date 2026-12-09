"use client"

import { getUsers } from "@/lib/users";
import { Users } from "@/types/users";
import { useEffect, useState } from "react";
import Image from "next/image";
import UserCard from "./UserCard";

const UserList = () => {
    const [staff, setStaff] = useState<Users[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const loadUser = async () => {
        const data = await getUsers();

        setStaff(data);
        setLoading(false);
      }

      loadUser();
    }, []);

    if(loading){
      return <p>Loading staff directory...</p>
    }

    if(staff.length === 0){
      return <p>No staff from the staff directory was able to load.</p>
    }



  return (
    <ul className="grid grid-cols-2 space-y-5 mx-10 gap-5">
      {
        staff.map((staff)=>(
          <UserCard key={staff.name} name={staff.name} email={staff.email} company={staff.company.name} />
        ))
      }
    </ul>
  )
}

export default UserList