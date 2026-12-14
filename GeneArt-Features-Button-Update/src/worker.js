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

const PREVIEW_UPLOAD_REPO = "mehtab-indie-developer/GeneArt-Marketplace";
const PREVIEW_UPLOAD_BRANCH = "main";
const PREVIEW_UPLOAD_MAX_FILES = 5;
const PREVIEW_UPLOAD_MAX_FILE_BYTES = 8 * 1024 * 1024;
const PREVIEW_UPLOAD_MAX_TOTAL_BYTES = 32 * 1024 * 1024;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Range, Content-Type",
  "Cache-Control": "public, max-age=3600"
};


function jsonResponse(payload,status,origin) {
  const headers = new Headers({
    "Content-Type":"application/json; charset=utf-8",
    "Cache-Control":"no-store",
    "X-Content-Type-Options":"nosniff"
  });
  if (origin) headers.set("Access-Control-Allow-Origin",origin);
  headers.set("Vary","Origin");
  return new Response(JSON.stringify(payload),{status,headers});
}
function safeSlug(value) {
  return String(value || "geneart-asset").toLowerCase().normalize("NFKD")
    .replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-")
    .replace(/^-+|-+$/g,"").slice(0,64) || "geneart-asset";
}
function bytesToBase64(bytes) {
  let binary = "";
  for (let offset=0; offset<bytes.length; offset+=0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset,Math.min(offset+0x8000,bytes.length)));
  }
  return btoa(binary);
}
function previewExtension(file) {
  const name=String(file.name || "").toLowerCase();
  const ext=name.slice(name.lastIndexOf("."));
  const expected={"image/webp":".webp","image/png":".png","image/jpeg":".jpg"}[file.type];
  if (!expected || ![".webp",".png",".jpg",".jpeg"].includes(ext)) return null;
  if ((ext===".webp"&&file.type!=="image/webp") || (ext===".png"&&file.type!=="image/png") ||
      ((ext===".jpg"||ext===".jpeg")&&file.type!=="image/jpeg")) return null;
  return ext===".jpeg" ? ".jpg" : ext;
}
function hasImageSignature(bytes,mime) {
  if (mime==="image/png") return bytes.length>=8 && bytes[0]===137 && bytes[1]===80 && bytes[2]===78 && bytes[3]===71 && bytes[4]===13 && bytes[5]===10 && bytes[6]===26 && bytes[7]===10;
  if (mime==="image/jpeg") return bytes.length>=3 && bytes[0]===255 && bytes[1]===216 && bytes[2]===255;
  if (mime==="image/webp") return bytes.length>=12 && String.fromCharCode(...bytes.subarray(0,4))==="RIFF" && String.fromCharCode(...bytes.subarray(8,12))==="WEBP";
  return false;
}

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

    if (url.pathname === "/api/preview-upload") {
      if (request.method === "OPTIONS") return new Response(null,{status:204,headers:corsHeaders});
      if (request.method !== "POST") return jsonResponse({ok:false,code:"method-not-allowed",error:"Use POST to upload preview images."},405);
      const origin = request.headers.get("Origin");
      if (origin && origin !== url.origin) return jsonResponse({ok:false,code:"origin-not-allowed",error:"Preview uploads must come from the GeneArt website."},403);
      if (!env.GENEART_GITHUB_TOKEN) return jsonResponse({ok:false,code:"preview-upload-not-configured",error:"Secure GitHub preview storage is not configured on the GeneArt Worker."},503,origin);
      const contentLength = Number(request.headers.get("Content-Length") || 0);
      if (contentLength > PREVIEW_UPLOAD_MAX_TOTAL_BYTES + 1024 * 1024) return jsonResponse({ok:false,code:"upload-too-large",error:"Preview upload exceeds the 32 MB total limit."},413,origin);
      try {
        const form = await request.formData();
        const category = String(form.get("category") || "").trim().slice(0,80);
        const assetName = String(form.get("assetName") || "GeneArt asset").trim().slice(0,120);
        const files = form.getAll("files").filter(value => value && typeof value.arrayBuffer === "function");
        if (!category || !assetName || !files.length || files.length > PREVIEW_UPLOAD_MAX_FILES) {
          return jsonResponse({ok:false,code:"invalid-preview-list",error:"Add between 1 and 5 preview images."},400,origin);
        }
        if (files.reduce((sum,file) => sum + file.size,0) > PREVIEW_UPLOAD_MAX_TOTAL_BYTES) {
          return jsonResponse({ok:false,code:"upload-too-large",error:"All preview images together must be 32 MB or smaller."},413,origin);
        }
        const uploaded = [];
        for (const file of files) {
          const extension = previewExtension(file);
          if (!extension || file.size < 1 || file.size > PREVIEW_UPLOAD_MAX_FILE_BYTES) {
            return jsonResponse({ok:false,code:"invalid-preview-file",error:"Only WEBP, PNG or JPG images up to 8 MB each are accepted."},400,origin);
          }
          const bytes = new Uint8Array(await file.arrayBuffer());
          if (!hasImageSignature(bytes,file.type)) {
            return jsonResponse({ok:false,code:"invalid-image-content",error:"A selected file does not contain a valid WEBP, PNG or JPG image."},400,origin);
          }
          const stem = safeSlug(String(file.name || "preview").replace(/\.[^.]+$/,"")).slice(0,48);
          const filename = stem + "-" + crypto.randomUUID() + extension;
          const path = "GeneArt-Features-Button-Update/assets/marketplace-previews/" +
            safeSlug(category) + "/" + safeSlug(assetName) + "/" + filename;
          const apiUrl = "https://api.github.com/repos/" + PREVIEW_UPLOAD_REPO + "/contents/" +
            path.split("/").map(encodeURIComponent).join("/");
          const response = await fetch(apiUrl,{
            method:"PUT",
            headers:{
              "Authorization":"Bearer " + env.GENEART_GITHUB_TOKEN,
              "Accept":"application/vnd.github+json",
              "X-GitHub-Api-Version":"2022-11-28",
              "User-Agent":"GeneArt-Marketplace-Preview-Uploader",
              "Content-Type":"application/json"
            },
            body:JSON.stringify({
              message:"Add GeneArt marketplace preview image: " + assetName,
              content:bytesToBase64(bytes),
              branch:PREVIEW_UPLOAD_BRANCH
            })
          });
          const result = await response.json().catch(() => ({}));
          if (!response.ok || !result.content || !result.content.download_url) {
            const detail = result.message ? " " + String(result.message).slice(0,200) : "";
            return jsonResponse({ok:false,code:"github-preview-upload-failed",error:"GitHub could not store a preview image." + detail,uploadedCount:uploaded.length},502,origin);
          }
          uploaded.push({name:file.name,size:file.size,type:file.type,path,url:result.content.download_url});
        }
        return jsonResponse({ok:true,files:uploaded},201,origin);
      } catch (error) {
        return jsonResponse({ok:false,code:"preview-upload-error",error:"Preview upload failed: " + String(error && error.message || error).slice(0,220)},400,origin);
      }
    }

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
