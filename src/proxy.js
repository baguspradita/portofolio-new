import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";

const ADMIN_PATH = "/admin";
const ADMIN_LOGIN_PATH = "/admin/login";

function isLoginRoute(pathname) {
  return pathname === ADMIN_LOGIN_PATH || pathname === `${ADMIN_LOGIN_PATH}/`;
}

function copyCookies(sourceResponse, targetResponse) {
  sourceResponse.cookies.getAll().forEach((cookie) => {
    targetResponse.cookies.set(cookie);
  });
  return targetResponse;
}

export async function proxy(request) {
  let response = NextResponse.next({
    request,
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const onLoginRoute = isLoginRoute(request.nextUrl.pathname);

  if (!supabaseUrl || !supabaseAnonKey || !adminEmail) {
    if (onLoginRoute) {
      return response;
    }
    return NextResponse.redirect(new URL(ADMIN_LOGIN_PATH, request.url));
  }

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        response = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  let user = null;
  try {
    const { data } = await supabase.auth.getUser();
    user = data?.user ?? null;
  } catch {
    user = null;
  }

  const isAdmin =
    Boolean(user?.email) &&
    Boolean(user?.email_confirmed_at) &&
    user.email.trim().toLowerCase() === adminEmail;

  if (onLoginRoute) {
    if (isAdmin) {
      return copyCookies(
        response,
        NextResponse.redirect(new URL(ADMIN_PATH, request.url))
      );
    }
    return response;
  }

  if (!isAdmin) {
    return copyCookies(
      response,
      NextResponse.redirect(new URL(ADMIN_LOGIN_PATH, request.url))
    );
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
