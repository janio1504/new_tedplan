import { GetServerSideProps, GetServerSidePropsContext, GetServerSidePropsResult } from "next";
import { parseCookies } from "nookies";

type AuthedHandler<P> = (
  ctx: GetServerSidePropsContext
) => Promise<GetServerSidePropsResult<P>>;

/**
 * Guard SSR para páginas do módulo SIMISAB.
 * Redireciona para `/` quando não há token.
 */
export function withSimisabAuth<P extends Record<string, unknown> = Record<string, never>>(
  handler?: AuthedHandler<P>
): GetServerSideProps<P> {
  return async (ctx) => {
    const { ["tedplan.token"]: token } = parseCookies(ctx);

    if (!token) {
      return {
        redirect: {
          destination: "/",
          permanent: false,
        },
      };
    }

    if (handler) {
      return handler(ctx);
    }

    return { props: {} as P };
  };
}
