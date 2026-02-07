'use client'
import {useLoginForm} from "@/modules/auth/hooks/use-login-form";
import {cn} from "@/shared/lib/utils";
import penis from "@/../public/penis.jpg";
import olen from "@/../public/olen.jpg";
import Image from "next/image";


interface Props {
    title: string;
    subtitle?: string;
    className?: string;
}

export const LoginForm: React.FC<Props> = ({title = "Логин", subtitle= "Войдите чтобы начать работу", className}) => {

    const {onSubmit, form, isPending} = useLoginForm();
    const {errors} = form.formState;

    return (
        <div className={"flex "}>
            <div className={cn(className, `bg-white border-r-2 backdrop-blur-2xl border-black rounded-l-xl p-5 grid gap-y-5`)} id="login-form">
                <p className={'text-4xl hover: animate-bounce flex items-center justify-center gap-x-[10px]'}>
                    Олений пенис мой талисман
                    <Image className={'animate-spin'} height={40} width={40} src={penis} alt={'Пенис'}/>
                </p>
                <div>
                    <h1 className={"text-xl sm:text-2xl font-medium text-foreground"}>
                        {title}
                    </h1>
                    <h2 className={"text-md sm:text-lg font-medium text-muted-foreground"}>
                        {subtitle}
                    </h2>
                    <form onSubmit={onSubmit} className={"grid gap-y-2.5"} aria-label={"Тело формы"}>
                        <div aria-label={"Поле формы"} className="grid gap-y-1.5">
                            <label htmlFor={"email"} className={""}>Введите почту</label>
                            <input {...form.register('email')} id="email" type={'email'} className={"px-3 py-2.5 border border-border rounded-lg"} placeholder={"dhfs@mail.com"} />
                            {errors.email &&
                                <p className="text-sm text-red-500">
                                    {errors.email.message}
                                </p>
                            }
                        </div>
                        <div aria-label={"Поле формы"} className="grid gap-y-1.5">
                            <label htmlFor={"password"} className={""}>Введите пароль</label>
                            <input {...form.register('password')}  id="password" type={'password'} className={"px-3 py-2.5 border border-border rounded-lg"} placeholder={""} />
                            {errors.password &&
                                <p className="text-sm text-red-500">
                                    {errors.password.message}
                                </p>
                            }
                        </div>
                        <div className="pt-4">
                            <button type={"submit"} className={"cursor-pointer w-full p-2.5 bg-zinc-900 transition-colors duration-200 hover:bg-zinc-700 text-zinc-50 rounded-lg"} >
                                {isPending ? "Вход" : "Войти"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            <div className="">
                <Image src={olen} alt={'олень'} className={"rounded-r-xl"} />
            </div>
        </div>
    );
}