import { LoginForm } from "@/components/login-form";

export default function LoginPage(){
    return(
        <>
           <main className="h-screen flex align-center justify-center ">
                <div className="w-xl">
                    <LoginForm />
                </div>
           </main>
        </>
    )
}