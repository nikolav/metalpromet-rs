import { useAuth } from "~/stores/use-auth.store";

export default defineNuxtRouteMiddleware((to, from) => {
  const { $$ } = useNuxtApp();
  const localePath = useLocalePath();
  const auth = useAuth();

  $$.onDebug({ "mw:authenticated": to, from });

  if (!auth.isAuth) {
    return navigateTo(
      localePath({
        name: $$.config("services.auth.DEFAULT_UNAUTHENTICATED_ROUTE_NAME"),
      }),
    );
  }
});
