import {LogoutForm} from "@/modules/auth/ui/logout-form";
import {getAccessToken} from "@/shared/lib/cookies";

export default async function IndexPage() {

  const isAuth = await getAccessToken();

  return (
      <div>
        {isAuth && <LogoutForm />}
      </div>
  );
}