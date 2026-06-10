/**
 * 한국어 호격조사(vocative) 자동 처리.
 * 받침 있음: "서준아" / "서준이"
 * 받침 없음: "민지야" / "민지"
 */
import { hasBatchim } from "./hangul";

/** 호격 — "서준아!" 또는 "민지야!" */
export function vocative(name: string): string {
  if (!name) return "";
  const last = name[name.length - 1];
  return hasBatchim(last) ? `${name}아` : `${name}야`;
}

/** 주격 보조 — "서준이" 또는 "민지" */
export function nameWithI(name: string): string {
  if (!name) return "";
  const last = name[name.length - 1];
  return hasBatchim(last) ? `${name}이` : name;
}

/** 목적격 — "서준이를" 또는 "민지를" */
export function withEulReul(name: string): string {
  if (!name) return "";
  const last = name[name.length - 1];
  return hasBatchim(last) ? `${name}을` : `${name}를`;
}

/** 템플릿 토큰 치환: {vocative} {nameI} {name} */
export function fill(template: string, name: string): string {
  return template
    .replace(/\{vocative\}/g, vocative(name))
    .replace(/\{nameI\}/g, nameWithI(name))
    .replace(/\{name\}/g, name);
}
