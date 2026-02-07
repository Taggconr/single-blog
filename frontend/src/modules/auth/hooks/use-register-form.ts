'use client'

import {useServerForm} from "@/config/forms/use-server.form";
import {RegisterFormValidated, registerSchema} from "@/modules/auth/models/register.schema";
import {registerAction} from "@/modules/auth/actions/register";

export function useRegisterForm () {
    return useServerForm<RegisterFormValidated>({
       schema: registerSchema,
       action: registerAction,
       defaultValues: {
           fullName: "",
           email: "",
           password: "",
       },
    });
}