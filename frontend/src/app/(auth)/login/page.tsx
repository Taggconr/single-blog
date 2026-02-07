import {LoginForm} from "@/modules/auth/ui/login-form";

export default function AuthLoginPage() {
  return (
      <div className={'w-full h-screen flex items-center justify-center'}>
        <LoginForm title={'Логин'} className={"max-w-xl w-full"} />
      </div>
  );
}