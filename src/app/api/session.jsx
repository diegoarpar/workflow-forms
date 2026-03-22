"use server";

import { cookies } from "next/headers";

const SetSessionCookie = async function (session) {
  const cookieStore = await cookies();
  cookieStore.delete("session");
  if (!!session) cookieStore.set("session", session, { expires: 1 });
};

const GetSessionCookie = async function () {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session");
  if (sessionCookie === undefined) return {};
  return JSON.parse(sessionCookie.value);
};

const SetSessionCookieTenant = async function (session) {
  const cookieStore = await cookies();
  cookieStore.delete("tenant");
  if (!!session) cookieStore.set("tenant", session);
};

const GetSessionCookieTenant = async function () {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("tenant");
  if (sessionCookie === undefined || sessionCookie === null) return {};
  return JSON.parse(sessionCookie.value);
};

export {
  SetSessionCookie,
  GetSessionCookie,
  SetSessionCookieTenant,
  GetSessionCookieTenant,
};
