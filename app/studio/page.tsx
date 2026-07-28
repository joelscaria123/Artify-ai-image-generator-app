import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";


async function StudioPage() {

    const {userId} = await auth();

    if(!userId){
        redirect("/sign-in")
    }
  return (
    <div>StudiPage</div>
  )
}

export default StudioPage;