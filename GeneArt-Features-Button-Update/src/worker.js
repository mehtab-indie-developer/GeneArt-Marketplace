const MODEL_FILES = Object.freeze({
  "4k.glb": {
    id: "1w1xKOd8qud9RBYVaXUosJwYTzIuU77jQ",
    filename: "lowpoly_anime_character_4k.glb",
    contentType: "model/gltf-binary"
  },
  "1k.gltf": {
    id: "1bCI_O28k647zpNqOzMHAUI6cszADEdWm",
    filename: "lowpoly_anime_character_1k.gltf",
    contentType: "model/gltf+json; charset=utf-8"
  }
});

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
  "Access-Control-Allow-Headers": "Range, Content-Type",
  "Cache-Control": "public, max-age=3600"
};

function textResponse(message, status) {
  return new Response(message, {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/model-proxy/")) {
      if (request.method === "OPTIONS") {
        return new Response(null, { status: 204, headers: corsHeaders });
      }
      if (request.method !== "GET" && request.method !== "HEAD") {
        return textResponse("Method not allowed.", 405);
      }

      const key = url.pathname.slice("/model-proxy/".length);
      const model = MODEL_FILES[key];
      if (!model) {
        return textResponse(
          "This glTF requested a companion .bin or texture file. Share that file's individual Drive link so it can be added to the model proxy.",
          404
        );
      }

      try {
        const driveUrl = "https://drive.usercontent.google.com/download?id=" +
          encodeURIComponent(model.id) + "&export=download&confirm=t";
        const upstream = await fetch(driveUrl, {
          method: request.method,
          redirect: "follow",
          headers: { "Accept": "application/json, model/gltf+json, application/octet-stream;q=0.9, */*;q=0.8" }
        });

        if (!upstream.ok) {
          return textResponse(
            "Google Drive could not return the model file (HTTP " + upstream.status +
            "). Check that sharing is set to Anyone with the link.",
            502
          );
        }

        const upstreamType = (upstream.headers.get("content-type") || "").toLowerCase();
        if (upstreamType.includes("text/html")) {
          return textResponse(
            "Google Drive returned a preview or permission page instead of the model file. Set sharing to Anyone with the link and check the file link.",
            502
          );
        }

        const headers = new Headers(corsHeaders);
        headers.set("Content-Type", model.contentType);
        headers.set(
          "Content-Disposition",
          (url.searchParams.get("download") === "1" ? "attachment" : "inline") +
          '; filename="' + model.filename + '"'
        );
        const length = upstream.headers.get("content-length");
        if (length) headers.set("Content-Length", length);
        const etag = upstream.headers.get("etag");
        if (etag) headers.set("ETag", etag);

        return new Response(request.method === "HEAD" ? null : upstream.body, {
          status: 200,
          headers
        });
      } catch (error) {
        return textResponse("Model proxy request failed: " + String(error?.message || error), 502);
      }
    }

    return env.ASSETS.fetch(request);
  }
};
