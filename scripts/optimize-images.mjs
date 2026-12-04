import sharp from "sharp";
import fs from "fs";
import path from "path";

const jobs = [
  {
    in: "public/pastel-island-beach.png",
    out: "public/pastel-island-beach.webp",
    maxW: 1920,
    webp: 82,
  },
  {
    in: "public/island-landscape.webp",
    out: "public/island-landscape.webp",
    maxW: 1600,
    webp: 80,
  },
  {
    in: "public/island-panorama.webp",
    out: "public/island-panorama.webp",
    maxW: 1920,
    webp: 80,
  },
  {
    in: "public/island-square.webp",
    out: "public/island-square.webp",
    maxW: 1024,
    webp: 80,
  },
  {
    in: "public/island-portrait.webp",
    out: "public/island-portrait.webp",
    maxW: 900,
    webp: 80,
  },
  {
    in: "public/images/food-truck.png",
    out: "public/images/food-truck.webp",
    maxW: 1024,
    webp: 82,
  },
  {
    in: "public/images/chef-andrew-framed.png",
    out: "public/images/chef-andrew-framed.webp",
    maxW: 800,
    webp: 82,
  },
  {
    in: "public/images/logo.png",
    out: "public/images/logo.webp",
    maxW: 384,
    webp: 90,
  },
  {
    in: "public/images/logo.png",
    out: "public/images/logo-og.webp",
    maxW: 1200,
    webp: 85,
  },
  {
    in: "public/coast.webp",
    out: "public/coast.webp",
    maxW: 512,
    webp: 78,
  },
  {
    in: "public/dish-0.webp",
    out: "public/dish-0.webp",
    maxW: 640,
    webp: 80,
  },
  {
    in: "public/dish-1.webp",
    out: "public/dish-1.webp",
    maxW: 640,
    webp: 80,
  },
  {
    in: "public/dish-2.webp",
    out: "public/dish-2.webp",
    maxW: 640,
    webp: 80,
  },
  {
    in: "public/images/hero.jpg",
    out: "public/images/hero.jpg",
    maxW: 1600,
    jpeg: 82,
  },
  {
    in: "public/images/menu-flyer.jpg",
    out: "public/images/menu-flyer.jpg",
    maxW: 1000,
    jpeg: 82,
  },
  {
    in: "public/images/chef-andrew-portrait.jpg",
    out: "public/images/chef-andrew-portrait.jpg",
    maxW: 768,
    jpeg: 82,
  },
  {
    in: "public/images/chef-andrew.jpg",
    out: "public/images/chef-andrew.jpg",
    maxW: 768,
    jpeg: 82,
  },
  {
    in: "public/images/logo.jpg",
    out: "public/images/logo.jpg",
    maxW: 512,
    jpeg: 85,
  },
  {
    in: "public/brand.webp",
    out: "public/brand.webp",
    maxW: 380,
    webp: 80,
  },
  {
    in: "public/header-dish-0.webp",
    out: "public/header-dish-0.webp",
    maxW: 400,
    webp: 80,
  },
  {
    in: "public/header-dish-1.webp",
    out: "public/header-dish-1.webp",
    maxW: 400,
    webp: 80,
  },
  {
    in: "public/header-dish-2.webp",
    out: "public/header-dish-2.webp",
    maxW: 400,
    webp: 80,
  },
];

function beforeKb(file) {
  return fs.existsSync(file) ? Math.round(fs.statSync(file).size / 1024) : 0;
}

for (const job of jobs) {
  if (!fs.existsSync(job.in)) {
    console.log("SKIP missing", job.in);
    continue;
  }
  const before = beforeKb(job.in);
  const meta = await sharp(job.in, { failOn: "none" }).metadata();
  let pipeline = sharp(job.in, { failOn: "none" }).rotate();
  if (job.maxW && meta.width && meta.width > job.maxW) {
    pipeline = pipeline.resize({
      width: job.maxW,
      withoutEnlargement: true,
    });
  }
  let buffer;
  if (job.webp != null) {
    buffer = await pipeline.webp({ quality: job.webp, effort: 6 }).toBuffer();
  } else if (job.jpeg != null) {
    buffer = await pipeline.jpeg({ quality: job.jpeg, mozjpeg: true }).toBuffer();
  } else {
    throw new Error("no encoder");
  }
  const staging = path.join("scripts", ".img-out", path.basename(job.out));
  fs.mkdirSync(path.dirname(staging), { recursive: true });
  fs.writeFileSync(staging, buffer);
  try {
    fs.writeFileSync(job.out, buffer);
  } catch (err) {
    const alt = job.out.replace(/(\.[^.]+)$/, ".min$1");
    fs.writeFileSync(alt, buffer);
    console.log("LOCKED wrote", alt, "instead of", job.out, String(err.code || err));
  }
  const after = Math.round(buffer.length / 1024);
  console.log(
    `${path.basename(job.in)} ${meta.width}x${meta.height} ${before}KB -> ${path.basename(job.out)} ${after}KB`,
  );
}

const remove = [
  "public/pastel-island-beach.png",
  "public/Pastel Island Beach with Palms.png",
  "public/images/food-truck.png",
  "public/images/chef-andrew-framed.png",
  "public/images/logo.png",
];
for (const f of remove) {
  if (fs.existsSync(f)) {
    const kb = beforeKb(f);
    fs.unlinkSync(f);
    console.log("REMOVED", f, kb + "KB");
  }
}
