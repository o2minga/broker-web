import fs from "node:fs";
import path from "node:path";
import { currentUser } from "../data";
import { DashboardBannerCarousel } from "./DashboardBannerCarousel";

// 업무 현황 맨 위 인사말 카드의 사진은 public/images/dashboard 폴더의 이미지 파일이다(이름순).
// 파일을 넣거나 빼면 카드가 넘기는 사진 장수가 바뀐다.
const DIR = path.join(process.cwd(), "public", "images", "dashboard");
const IMAGE_FILE = /\.(png|jpe?g|webp|avif)$/i;

function loadImages(): string[] {
  try {
    return fs
      .readdirSync(DIR)
      .filter((name) => IMAGE_FILE.test(name))
      .sort()
      .map((name) => `/images/dashboard/${name}`);
  } catch {
    return [];
  }
}

/** 업무 현황 맨 위의 인사말 카드. 사진이 여러 장이면 자동으로 넘어간다. */
export function DashboardBanner() {
  return <DashboardBannerCarousel images={loadImages()} userName={currentUser.name} />;
}
