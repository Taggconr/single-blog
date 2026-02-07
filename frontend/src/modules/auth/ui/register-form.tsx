'use client'

import {cn} from "@/shared/lib/utils";
import {useRegisterForm} from "@/modules/auth/hooks/use-register-form";

interface Props {
    title: string;
    subtitle?: string;
    className?: string;
}

export const RegisterForm: React.FC<Props> = ({title = "Регистрация", subtitle= "Зарегистрируйтесь чтобы начать работу", className}) => {
    const {form, isPending, onSubmit} = useRegisterForm();
    const {errors} = form.formState;
    return (
        <div className={cn(className, "bg-white animate-spin rounded-4xl p-5 grid gap-y-5")} id="register-form">
            <div className="grid gap-y-4">
                <h1 className={"text-xl sm:text-2xl font-medium text-foreground"}>
                    {title}
                </h1>
                <h2 className={"text-md sm:text-lg font-medium text-muted-foreground"}>
                    {subtitle}
                </h2>
            </div>
            <form onSubmit={onSubmit} className={"grid gap-y-2.5"} aria-label={"Тело формы"}>
                <div aria-label={"Поле формы"} className="grid gap-y-1.5">
                    <label htmlFor={"name"} className={""}>Введите имя</label>
                    <input {...form.register('fullName')} id="name" type={'text'} className={"px-3 py-2.5 border border-border rounded-lg"} placeholder={"Иванов Николай"} />
                    {errors.fullName &&
                        <p className="text-sm text-red-500">
                            {errors.fullName.message}
                        </p>
                    }

                </div>
                <div aria-label={"Поле формы"} className="grid gap-y-1.5">
                    <label htmlFor={"email"} className={""}>Введите email</label>
                    <input {...form.register('email')} id="email" type={'email'} className={"px-3 py-2.5 border border-border rounded-lg"} placeholder={"loxozaur@mail.ru"} />
                    {errors.email &&
                        <p className="text-sm text-red-500">
                            {errors.email.message}
                        </p>
                    }
                </div>
                <div aria-label={"Поле формы"} className="grid gap-y-1.5">
                    <label htmlFor={"password"} className={""}>Придумайте пароль</label>
                    <input {...form.register('password')} id="password" type={'password'} className={"px-3 py-2.5 border border-border rounded-lg"} />
                    {errors.password &&
                        <p className="text-sm text-red-500">
                            {errors.password.message}
                        </p>
                    }
                </div>
                <div aria-label={"Поле формы"} className="grid gap-y-1.5">
                    <label htmlFor={"passwordConfirm"} className={""}>Повторите пароль</label>
                    <input  id="passwordConfirm" type={'password'} className={"px-3 py-2.5 border border-border rounded-lg"} />

                </div>
                <div className="pt-4">
                    <button type={"submit"} className={"cursor-pointer w-full p-2.5 bg-zinc-900 transition-colors duration-200 hover:bg-zinc-700 text-zinc-50 rounded-lg"} >
                        {isPending ? "Создание аккаунта" : "Зарегистрироваться"}
                    </button>
                </div>
            </form>
        </div>
    );
}