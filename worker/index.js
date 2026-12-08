// The site itself is the static files in dist/. This small script only forwards the other
// addresses (www, and the American spelling flyingcolors.app) to the main one, page for page.
const MAIN = "flyingcolours.app";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname !== MAIN && !url.hostname.endsWith(".workers.dev")) {
      url.hostname = MAIN;
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
