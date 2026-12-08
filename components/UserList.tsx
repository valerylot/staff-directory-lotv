"use client"

import { getUsers } from "@/lib/users";
import { Users } from "@/types/users";
import { useEffect, useState } from "react";
import Image from "next/image";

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
    <ul className="grid grid-cols-3 space-y-5 py-5">
      {
        staff.map((staff)=>(
          <li key={staff.name} className="w-80 flex flex-col border rounded-md p-5 ml-20">
            <Image
              src="/blobmon.png"
              alt="Image of blobmon"
              width={96}
              height={96}
              className="h-25 w-25 rounded-md"
            />
            <span className="text-3xl">{staff.name}</span>
            <span>Email: {staff.email}</span>
            <span>Company: {staff.company.name}</span>
          </li>
        ))
      }
    </ul>
  )
}

export default UserList