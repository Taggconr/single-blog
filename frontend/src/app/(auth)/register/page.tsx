import {RegisterForm} from "@/modules/auth";

export default function AuthRegisterPage() {
  return (
      <div className={"w-full  h-screen flex items-center justify-center"}>
        <RegisterForm className={"max-w-xl w-full"} title={'Регистрация'} />
      </div>
  );
}








