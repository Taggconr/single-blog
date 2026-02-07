"use client"
import {useLogoutForm} from "@/modules/auth/hooks/use-logout-form";

export function LogoutForm() {
    const { onSubmit, isPending } = useLogoutForm();
    return(
        <form onSubmit={onSubmit}>
            <button type={'submit'}>
                {isPending ? 'Выход...' : 'Выход'}
            </button>
        </form>
    );
}