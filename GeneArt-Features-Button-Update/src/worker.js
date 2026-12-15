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


const COMMUNITY_VRM_LISTINGS_PATH = "GeneArt-Features-Button-Update/assets/community-listings/vrm.json";

function githubApiHeaders(token) {
  return {
    "Authorization": "Bearer " + token,
    "Accept": "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "GeneArt-Marketplace-VRM-Publisher"
  };
}
function utf8ToBase64(value) {
  return bytesToBase64(new TextEncoder().encode(String(value)));
}
function base64ToUtf8(value) {
  const binary = atob(String(value || "").replace(/\s/g, ""));
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
  return new TextDecoder().decode(bytes);
}
function cleanListingText(value, maxLength) {
  return String(value == null ? "" : value).replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, maxLength);
}
function isAllowedPreviewUrl(value) {
  try {
    const parsed = new URL(String(value || ""));
    return parsed.protocol === "https:" &&
      parsed.hostname === "raw.githubusercontent.com" &&
      parsed.pathname.startsWith("/mehtab-indie-developer/GeneArt-Marketplace/main/GeneArt-Features-Button-Update/assets/marketplace-previews/");
  } catch (_) { return false; }
}
async function readVrmListingFile(token) {
  const endpoint = "https://api.github.com/repos/" + PREVIEW_UPLOAD_REPO + "/contents/" +
    COMMUNITY_VRM_LISTINGS_PATH.split("/").map(encodeURIComponent).join("/") +
    "?ref=" + encodeURIComponent(PREVIEW_UPLOAD_BRANCH);
  const response = await fetch(endpoint, { headers: githubApiHeaders(token) });
  if (response.status === 404) return { listings: [], sha: null };
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error("Could not read the VRM catalogue from GitHub (HTTP " + response.status + ").");
  const decoded = base64ToUtf8(result.content || "");
  let listings = [];
  try { listings = JSON.parse(decoded); } catch (_) { listings = []; }
  if (!Array.isArray(listings)) listings = [];
  return { listings, sha: result.sha || null };
}
async function handleVrmListings(request, env, url) {
  const origin = request.headers.get("Origin");
  if (origin && origin !== url.origin) {
    return jsonResponse({ ok: false, code: "origin-not-allowed", error: "VRM listings must be requested from the GeneArt website." }, 403, origin);
  }
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders });
  if (request.method !== "GET" && request.method !== "POST") {
    return jsonResponse({ ok: false, code: "method-not-allowed", error: "Use GET or POST for VRM listings." }, 405, origin);
  }
  if (!env.GENEART_GITHUB_TOKEN) {
    // Community VRM listings are optional. Keep the public homepage healthy when
    // storage has not been configured, but continue to reject listing uploads.
    if (request.method === "GET") {
      return jsonResponse({ ok: true, listings: [], storageConfigured: false }, 200, origin);
    }
    return jsonResponse({ ok: false, code: "vrm-storage-not-configured", error: "VRM catalogue storage is not configured on the GeneArt Worker." }, 503, origin);
  }

  try {
    if (request.method === "GET") {
      const stored = await readVrmListingFile(env.GENEART_GITHUB_TOKEN);
      return jsonResponse({ ok: true, listings: stored.listings }, 200, origin);
    }

    const contentLength = Number(request.headers.get("Content-Length") || 0);
    if (contentLength > 96 * 1024) {
      return jsonResponse({ ok: false, code: "listing-too-large", error: "VRM listing details exceed the allowed size." }, 413, origin);
    }
    const body = await request.json();
    if (!body || body.category !== "VRoid / VRM") {
      return jsonResponse({ ok: false, code: "invalid-category", error: "Only VRoid / VRM listings are accepted by this endpoint." }, 400, origin);
    }
    const name = cleanListingText(body.name, 120);
    const previewImages = Array.isArray(body.previewImages)
      ? body.previewImages.filter(isAllowedPreviewUrl).slice(0, PREVIEW_UPLOAD_MAX_FILES)
      : [];
    const downloadLinks = Array.isArray(body.downloadLinks) ? body.downloadLinks.slice(0, 5).map(item => {
      let urlValue = "";
      try {
        const parsed = new URL(String(item && item.downloadUrl || ""));
        if (parsed.protocol === "https:") urlValue = parsed.toString();
      } catch (_) {}
      return urlValue ? {
        name: cleanListingText(item.name || "Download", 60),
        downloadUrl: urlValue,
        method: cleanListingText(item.method || "Secure download link", 100)
      } : null;
    }).filter(Boolean) : [];
    if (!name || !previewImages.length || !downloadLinks.length) {
      return jsonResponse({ ok: false, code: "incomplete-vrm-listing", error: "A model name, uploaded preview image and HTTPS download link are required." }, 400, origin);
    }
    const fieldsInput = body.fields && typeof body.fields === "object" ? body.fields : {};
    const allowedFieldNames = [
      "creatorName", "creatorLink", "shortDescription", "fullDescription", "license", "tags",
      "avatarType", "vrmVersion", "modelVersion", "polygonCount", "textureResolution",
      "humanoidRig", "expressions", "eyeTracking", "lipSync", "springBones",
      "commercialUse", "modification", "redistribution", "testedApps", "sourceTool", "fileSize"
    ];
    const fields = {};
    allowedFieldNames.forEach(key => {
      const value = fieldsInput[key];
      if (Array.isArray(value)) {
        fields[key] = value.map(item => cleanListingText(item, 100)).slice(0, 20);
      } else if (value != null) {
        fields[key] = cleanListingText(value, key === "fullDescription" ? 2000 : key === "license" ? 500 : 300);
      }
    });
    let creatorUrl = "";
    try {
      const parsedCreator = new URL(String(fields.creatorLink || ""));
      if (parsedCreator.protocol === "https:") creatorUrl = parsedCreator.toString();
    } catch (_) {}
    const listing = {
      id: "community-vrm-" + crypto.randomUUID(),
      category: "VRoid / VRM",
      name,
      description: cleanListingText(body.description || fields.fullDescription || fields.shortDescription, 2000),
      creatorName: cleanListingText(fields.creatorName, 120),
      creatorUrl,
      license: cleanListingText(fields.license, 500),
      tags: Array.isArray(fields.tags) ? fields.tags : cleanListingText(fields.tags, 500).split(",").map(item => item.trim()).filter(Boolean).slice(0, 20),
      previewImages,
      vrmDownloadUrl: downloadLinks[0].downloadUrl,
      downloadLinks,
      fields,
      createdAt: new Date().toISOString(),
      status: "published"
    };

    const stored = await readVrmListingFile(env.GENEART_GITHUB_TOKEN);
    const nextListings = stored.listings.filter(item => item && item.id !== listing.id);
    nextListings.push(listing);
    if (nextListings.length > 500) {
      return jsonResponse({ ok: false, code: "vrm-catalogue-limit", error: "The VRM catalogue has reached its current listing limit." }, 409, origin);
    }
    const apiUrl = "https://api.github.com/repos/" + PREVIEW_UPLOAD_REPO + "/contents/" +
      COMMUNITY_VRM_LISTINGS_PATH.split("/").map(encodeURIComponent).join("/");
    const writeBody = {
      message: "Publish VRM marketplace listing: " + name,
      content: utf8ToBase64(JSON.stringify(nextListings, null, 2) + "\n"),
      branch: PREVIEW_UPLOAD_BRANCH
    };
    if (stored.sha) writeBody.sha = stored.sha;
    const response = await fetch(apiUrl, {
      method: "PUT",
      headers: { ...githubApiHeaders(env.GENEART_GITHUB_TOKEN), "Content-Type": "application/json" },
      body: JSON.stringify(writeBody)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.content) {
      return jsonResponse({ ok: false, code: "vrm-publish-failed", error: "GitHub could not publish this VRM listing." + (result.message ? " " + String(result.message).slice(0, 160) : "") }, 502, origin);
    }
    return jsonResponse({ ok: true, listing, publishedCount: nextListings.length }, 201, origin);
  } catch (error) {
    return jsonResponse({ ok: false, code: "vrm-listing-error", error: String(error && error.message || "VRM listing operation failed.").slice(0, 240) }, 502, origin);
  }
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


const GENEART_MUSIC_MASTER_PATH = "GeneArt-Features-Button-Update/assets/Lost in the Shadows.mp3";
const GENEART_MUSIC_MASTER_RAW_URL = "https://raw.githubusercontent.com/mehtab-indie-developer/GeneArt-Marketplace/main/GeneArt-Features-Button-Update/assets/Lost%20in%20the%20Shadows.mp3";
const GENEART_MUSIC_MASTER_SHA256 = "89f1c680c0aeca7a04f58e659921e092a81fe0fe8890f8467398fa16f8cfdc04";
const GENEART_MUSIC_MASTER_SIZE = 5334045;
const GENEART_LET_THEM_RISE_SIZE = 5544837;
const GENEART_MUSIC_TRACKS = {
  "lost-in-the-shadows": {
    rawUrl: GENEART_MUSIC_MASTER_RAW_URL,
    filename: "Lost in the Shadows.mp3",
    size: GENEART_MUSIC_MASTER_SIZE
  },
  "let-them-rise": {
    rawUrl: "https://raw.githubusercontent.com/mehtab-indie-developer/GeneArt-Marketplace/main/GeneArt-Features-Button-Update/assets/__Let%20Them%20Rise___.mp3",
    filename: "Let Them Rise.mp3",
    size: GENEART_LET_THEM_RISE_SIZE
  }
};

function musicMasterJson(available, size, storageConfigured, trackKey) {
  const suffix = trackKey && trackKey !== "lost-in-the-shadows" ? "&track=" + encodeURIComponent(trackKey) : "";
  return {
    ok: true,
    available,
    storageConfigured,
    url: available ? "/api/audio-master?stream=1" + suffix : null,
    downloadUrl: available ? "/api/audio-master?download=1" + suffix : null,
    size: available ? size : null
  };
}

async function handleGeneArtMusicMaster(request, env, url) {
  const origin = request.headers.get("Origin");
  if (origin && origin !== url.origin) {
    return jsonResponse({ ok: false, code: "origin-not-allowed", error: "Music uploads must come from the GeneArt website." }, 403, origin);
  }
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders });
  if (request.method !== "GET" && request.method !== "HEAD" && request.method !== "POST") {
    return jsonResponse({ ok: false, code: "method-not-allowed", error: "Use GET, HEAD or POST for the original music master." }, 405, origin);
  }

  const trackKey = url.searchParams.get("track") || "lost-in-the-shadows";
  const selectedTrack = GENEART_MUSIC_TRACKS[trackKey];
  if (!selectedTrack) {
    return jsonResponse({ ok: false, code: "unknown-music-track", error: "This music track is not registered for web playback." }, 404, origin);
  }

  try {
    const download = url.searchParams.get("download") === "1";
    const stream = url.searchParams.get("stream") === "1";
    if ((request.method === "GET" || request.method === "HEAD") && (download || stream)) {
      const upstreamHeaders = new Headers();
      const range = request.headers.get("Range");
      if (range) upstreamHeaders.set("Range", range);
      const upstream = await fetch(selectedTrack.rawUrl, {
        method: request.method,
        headers: upstreamHeaders
      });
      if (!upstream.ok) {
        return jsonResponse({ ok: false, code: "music-file-not-found", error: "The original MP3 is not available in the GitHub repository yet." }, 404, origin);
      }
      const headers = new Headers(corsHeaders);
      headers.set("Content-Type", "audio/mpeg");
      headers.set("Cache-Control", "public, max-age=86400");
      headers.set("Accept-Ranges", "bytes");
      headers.set("Content-Disposition", (download ? "attachment" : "inline") + '; filename="' + selectedTrack.filename + '"');
      const length = upstream.headers.get("Content-Length");
      if (length) headers.set("Content-Length", length);
      const contentRange = upstream.headers.get("Content-Range");
      if (contentRange) headers.set("Content-Range", contentRange);
      return new Response(request.method === "HEAD" ? null : upstream.body, {
        status: upstream.status,
        headers
      });
    }

    if (request.method === "GET" || request.method === "HEAD") {
      const check = await fetch(selectedTrack.rawUrl, {
        method: "HEAD",
        headers: { "Cache-Control": "no-cache" }
      });
      const available = check.ok;
      const size = Number(check.headers.get("Content-Length") || 0) || GENEART_MUSIC_MASTER_SIZE;
      return jsonResponse(musicMasterJson(available, size, !!env.GENEART_GITHUB_TOKEN, trackKey), 200, origin);
    }

    if (trackKey !== "lost-in-the-shadows") {
      return jsonResponse({ ok: false, code: "music-upload-track-not-supported", error: "This endpoint only accepts the verified Lost in the Shadows master for uploads." }, 400, origin);
    }

    if (!env.GENEART_GITHUB_TOKEN) {
      return jsonResponse({
        ok: false,
        code: "github-music-storage-not-configured",
        error: "GitHub music uploads are not configured. Add the GENEART_GITHUB_TOKEN repository secret with Contents: Read and write permission, then redeploy GeneArt."
      }, 503, origin);
    }

    const contentLength = Number(request.headers.get("Content-Length") || 0);
    if (contentLength > GENEART_MUSIC_MASTER_SIZE + 1024 * 1024) {
      return jsonResponse({ ok: false, code: "music-file-too-large", error: "The original MP3 exceeds the approved master file size." }, 413, origin);
    }

    const form = await request.formData();
    const file = form.get("file");
    if (!file || typeof file.arrayBuffer !== "function" || !/\.mp3$/i.test(String(file.name || "")) ||
        file.size !== GENEART_MUSIC_MASTER_SIZE || (file.type && !["audio/mpeg", "audio/mp3", "audio/x-mpeg"].includes(file.type))) {
      return jsonResponse({ ok: false, code: "invalid-music-master", error: "Select the verified Lost in the Shadows MP3 master file." }, 400, origin);
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    const hash = Array.from(new Uint8Array(digest), value => value.toString(16).padStart(2, "0")).join("");
    if (hash !== GENEART_MUSIC_MASTER_SHA256) {
      return jsonResponse({ ok: false, code: "music-master-checksum-mismatch", error: "This file does not match the verified ZGene Network Studio master." }, 422, origin);
    }

    const apiUrl = "https://api.github.com/repos/mehtab-indie-developer/GeneArt-Marketplace/contents/" +
      GENEART_MUSIC_MASTER_PATH.split("/").map(encodeURIComponent).join("/");
    const headers = { ...githubApiHeaders(env.GENEART_GITHUB_TOKEN), "Content-Type": "application/json" };
    const existingResponse = await fetch(apiUrl + "?ref=main", { headers });
    let existing = null;
    if (existingResponse.ok) existing = await existingResponse.json();
    else if (existingResponse.status !== 404) {
      const detail = await existingResponse.json().catch(() => ({}));
      throw new Error("GitHub could not check the existing MP3 file (HTTP " + existingResponse.status + "). " + String(detail.message || "").slice(0, 140));
    }

    const body = {
      message: "Add Lost in the Shadows original MP3",
      content: bytesToBase64(bytes),
      branch: "main"
    };
    if (existing && existing.sha) body.sha = existing.sha;

    const uploadResponse = await fetch(apiUrl, {
      method: "PUT",
      headers,
      body: JSON.stringify(body)
    });
    const uploaded = await uploadResponse.json().catch(() => ({}));
    if (!uploadResponse.ok || !uploaded.content) {
      throw new Error("GitHub could not commit the original MP3 (HTTP " + uploadResponse.status + "). " + String(uploaded.message || "").slice(0, 160));
    }

    return jsonResponse({
      ...musicMasterJson(true, bytes.byteLength, true),
      alreadyPublished: !!existing,
      storage: "github",
      commit: uploaded.commit && uploaded.commit.sha ? uploaded.commit.sha : null
    }, existing ? 200 : 201, origin);
  } catch (error) {
    return jsonResponse({
      ok: false,
      code: "music-master-github-error",
      error: "GitHub music upload failed: " + String(error && error.message || error).slice(0, 220)
    }, 502, origin);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/audio-master") {
      return handleGeneArtMusicMaster(request, env, url);
    }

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

    if (url.pathname === "/api/vrm-listings") {
      return handleVrmListings(request, env, url);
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
