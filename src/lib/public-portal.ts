export const isPublicPortalEnabled = (): boolean => {
  return process.env.NEXT_PUBLIC_ENABLE_PUBLIC_PORTAL === "true";
};
