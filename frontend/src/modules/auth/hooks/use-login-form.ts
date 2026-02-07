'use client'

import {useServerForm} from "@/config/forms/use-server.form";
import {loginFormValidated, loginSchema} from "@/modules/auth/models/login.schema";
import {loginAction} from "@/modules/auth/actions/login";

export function useLoginForm() {
    return useServerForm<loginFormValidated>({
        schema: loginSchema,
        action: loginAction,
        defaultValues: {
            email: "",
            password: "",
        }
    });
}