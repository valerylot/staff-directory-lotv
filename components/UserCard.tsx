import Image from "next/image";

interface UserCardProps {
    name: string;
    email: string;
    company: string;
}

const UserCard = ({ name, email, company }: UserCardProps) => {
    return (
        <li className="border-3 border-emerald-700 p-5 flex flex-col h-60 rounded-lg">
            <Image
                src="/blobmon.png"
                alt="Image of blobmon"
                width={96}
                height={96}
                className="h-25 w-25 rounded-md"
            />
            <span className="text-3xl">{name}</span>
            <span>Email: {email}</span>
            <span>Company: {company}</span>
        </li>
    )
}

export default UserCard