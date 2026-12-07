import { useAuth } from "~/stores/use-auth.store";

export default defineNuxtRouteMiddleware((to, from) => {
  const { $$ } = useNuxtApp();
  const auth = useAuth();

  $$.onDebug({ "mw:guest": { to, from } });

  if (auth.isAuth)
    return navigateTo({
      name: $$.config("services.auth.DEFAULT_AUTHENTICATED_ROUTE_NAME"),
    });
});
