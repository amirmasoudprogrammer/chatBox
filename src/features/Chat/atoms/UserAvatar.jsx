import Image from "next/image";

 function UserAvatar({ name, email, avatar }) {
    return (
        <div className="flex flex-col items-start ml-2">
            <Image
                className="rounded-lg"
                src={"/image/image.jpg"}
                alt="avatar"
                width={54}
                height={54}
            />
            <span className="text-[18px] text-[#667085]">{name}</span>
            <p className="text-[12px] text-[#667085]">{email}</p>
        </div>
    );
}
export default UserAvatar